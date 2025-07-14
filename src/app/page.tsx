import Link from 'next/link';
import {
  Users,
  Bell,
  UserCheck,
  Video,
  Eye,
  FileText,
  Shield,
  Zap,
  Smartphone,
} from 'lucide-react';
import Image from 'next/image';
import Card, { CardContent } from '@qcVkyc/components/ui/Cards';
import Button from '@qcVkyc/components/ui/Buttons';
import Input from '@qcVkyc/components/ui/TextField';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Image
                  src="/assets/icons/logo-blue.png"
                  alt="Qualtech Logo"
                  width={120}
                  height={32}
                  className="h-8 w-auto"
                />
              </Link>
            </div>
            <Link href="/login">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Login</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Top Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Accelerate Your <span className="text-blue-600"> Identity Verification</span> with Live Video
              </h1>
              <p className="text-xl text-gray-600 mb-8">
              Integrate our plug‑and‑play Video KYC starter kit in just minutes and begin onboarding users securely, compliantly, and at scale. Empower your platform with nextlevel digital trust
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Get Started →
                </Button>
                <Button size="lg" variant="outline">
                  Explore Features
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/assets/images/landing-pic.jpg"
                alt="Team collaboration"
                className="rounded-lg shadow-xl w-full h-auto"
                width={800}
                height={400}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">
              Everything you need to build modern, secure, and scalable applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Customer Demographic */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Customer Demographic</h3>
                <p className="text-gray-600">
                  Advanced demographic analysis and customer segmentation with AI-powered insights.
                </p>
              </CardContent>
            </Card>

            {/* Intelligent Notification Service */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Bell className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Intelligent Notification Service
                </h3>
                <p className="text-gray-600">
                  Smart notification system with personalized delivery and engagement tracking.
                </p>
              </CardContent>
            </Card>

            {/* Face Match Verification */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <UserCheck className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Face Match Verification
                </h3>
                <p className="text-gray-600">
                  Secure biometric verification with advanced face matching algorithms.
                </p>
              </CardContent>
            </Card>

            {/* Face Detection for Call Integrity */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Video className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Face Detection for Call Integrity
                </h3>
                <p className="text-gray-600">
                  Real-time face detection to ensure call authenticity and prevent fraud.
                </p>
              </CardContent>
            </Card>

            {/* Face Liveness Detection */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Eye className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Face Liveness Detection
                </h3>
                <p className="text-gray-600">
                  Anti-spoofing technology to detect live faces and prevent presentation attacks.
                </p>
              </CardContent>
            </Card>

            {/* AI powered ODC for KYC documents */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  AI powered ODC for KYC documents
                </h3>
                <p className="text-gray-600">
                  Optical Document Capture with AI for automated KYC document processing.
                </p>
              </CardContent>
            </Card>

            {/* Enterprise Security */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Enterprise Security</h3>
                <p className="text-gray-600">
                  Built-in JWT authentication, role-based access control, and secure password
                  hashing.
                </p>
              </CardContent>
            </Card>

            {/* High Performance */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">High Performance</h3>
                <p className="text-gray-600">
                  Optimized for speed with caching, database indexing, and efficient queries.
                </p>
              </CardContent>
            </Card>

            {/* Responsive Design */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Responsive Design</h3>
                <p className="text-gray-600">
                  Fully responsive layouts that work on all devices and screen sizes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of developers who are already building amazing applications with
            Qualtech.
          </p>
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700"
            aria-label="Get started with Qualtech"
          >
            Get Started →
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">ABOUT QUALTECH</h3>
              <p className="text-gray-400 mb-4">
                A robust Next JS application with modern features and security built for
                enterprise applications.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">PRODUCT</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Releases
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">COMPANY</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">NEWSLETTER</h3>
              <p className="text-gray-400 mb-4">
                Subscribe to our newsletter for the latest updates and news.
              </p>
              <div className="flex">
                <Input
                  type="email"
                  placeholder="Email address"
                  className="bg-gray-800 border-gray-700 text-white"
                />
                <Button className="ml-2 bg-blue-600 hover:bg-blue-700">Subscribe</Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© 2025 Qualtech. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-white">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
