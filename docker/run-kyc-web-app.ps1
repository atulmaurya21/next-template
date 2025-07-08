# Run-Docker.ps1
# PowerShell script to build and run the KYC Web App in Docker
# Requires: Docker Desktop running

# Stop on first error
$ErrorActionPreference = "Stop"

# Configuration
$IMAGE_NAME = "kyc-web-app"
$CONTAINER_NAME = "kyc-web-app-container"
$ENV_FILE = ".env.uat"

# Default port if not specified in .env.uat
$DEFAULT_PORT = 3000
$PORT = $DEFAULT_PORT

# Function to display colored output
function Write-Info {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor Cyan
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor Green
}

function Write-ErrorMsg {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor Red
}

# Check if Docker is running
try {
    docker info --format "" | Out-Null
} catch {
    Write-ErrorMsg "Docker is not running. Please start Docker Desktop and try again."
    exit 1
}

# Clean up any existing containers and images
Write-Info "Cleaning up existing Docker resources..."

# Stop and remove any running containers
$existingContainers = docker ps -a --filter "name=^${CONTAINER_NAME}$" --format '{{.Names}}'
if ($existingContainers) {
    Write-Info "Removing existing containers..."
    docker stop $CONTAINER_NAME 2>&1 | Out-Null
    docker rm $CONTAINER_NAME 2>&1 | Out-Null
}

# Remove any existing images
$existingImages = docker images -q $IMAGE_NAME
if ($existingImages) {
    Write-Info "Removing existing images..."
    docker rmi -f $existingImages 2>&1 | Out-Null
}

# Build the Docker image from the project root directory
$projectRoot = Split-Path -Parent $PSScriptRoot
Write-Info "Building Docker image: $IMAGE_NAME from $projectRoot"
try {
    # Change to project root and build from there
    Push-Location $projectRoot
    docker build --no-cache -t $IMAGE_NAME -f docker/Dockerfile .
    if ($LASTEXITCODE -ne 0) { throw "Docker build failed" }
    Pop-Location
    Write-Success "Docker image built successfully"
} catch {
    Pop-Location -ErrorAction SilentlyContinue
    Write-ErrorMsg "Failed to build Docker image. Error: $_"
    exit 1
}

# Prepare environment variables
$envArgs = @()

# Load environment variables
if (Test-Path $ENV_FILE) {
    Write-Info "Loading environment variables from $ENV_FILE"
    Get-Content $ENV_FILE | ForEach-Object {
        $name, $value = $_ -split '=', 2
        if ($name -and $value) {
            if ($name -eq "PORT") {
                $script:PORT = $value.Trim()
                Write-Info "Using port from $($ENV_FILE): $($PORT)"
            }
            $envArgs += "-e ${name}=${value}"
        }
    }
} else {
    Write-Info "No $ENV_FILE file found. Using default port: $PORT"
}

# Run the container
Write-Info "Starting container: $CONTAINER_NAME on port $PORT"
try {
    # Remove container if it exists
    if (docker ps -a --format '{{.Names}}' | Select-String -Pattern "^$CONTAINER_NAME$") {
        docker stop $CONTAINER_NAME 2>&1 | Out-Null
        docker rm $CONTAINER_NAME 2>&1 | Out-Null
    }

    # Ensure PORT is passed to the container
    $envArgs = @("-e PORT=${PORT}") + $envArgs | Where-Object { $_ -ne "-e PORT=" }
    
    # Run the container
    $envArgsString = $envArgs -join ' '
    $command = "docker run -d --name ${CONTAINER_NAME} -p ${PORT}:${PORT} ${envArgsString} ${IMAGE_NAME}"
    Invoke-Expression $command
    
    # Wait for container to start
    $maxAttempts = 10
    $attempt = 0
    $containerRunning = $false
    
    while ($attempt -lt $maxAttempts) {
        $containerStatus = docker inspect -f '{{.State.Running}}' $CONTAINER_NAME 2>$null
        if ($containerStatus -eq 'true') {
            $containerRunning = $true
            break
        }
        $attempt++
        Start-Sleep -Seconds 2
    }
    
    if (-not $containerRunning) {
        throw "Container failed to start"
    }
    
    Write-Success "Container started successfully"
    Write-Host "`nApplication is running at: http://localhost:${PORT}" -ForegroundColor Green
    
    # Show logs with error handling
    Write-Host "`n=== Container Logs (Ctrl+C to stop) ===" -ForegroundColor Yellow
    try {
        docker logs -f $CONTAINER_NAME
    } catch {
        Write-ErrorMsg "Failed to stream logs: $_"
    }
    
} catch {
    Write-ErrorMsg "Failed to start container: $_"
    if (docker ps -a --format '{{.Names}}' | Select-String -Pattern "^$CONTAINER_NAME$") {
        Write-Host "`nContainer logs:" -ForegroundColor Red
        docker logs $CONTAINER_NAME
    }
    exit 1
}

# Handle cleanup on Ctrl+C
try {
    [Console]::TreatControlCAsInput = $true
    while ($true) {
        if ([Console]::KeyAvailable) {
            $key = [Console]::ReadKey($true)
            if (($key.Modifiers -band [ConsoleModifiers]::Control) -and ($key.Key -eq [ConsoleKey]::C)) {
                throw "User interrupted"
            }
        }
        Start-Sleep -Milliseconds 100
    }
} catch {
    Write-Host "`nCleaning up..." -ForegroundColor Yellow
    docker stop $CONTAINER_NAME 2>&1 | Out-Null
    docker rm $CONTAINER_NAME 2>&1 | Out-Null
    Write-Success "Container stopped and removed"
    exit 0
}
