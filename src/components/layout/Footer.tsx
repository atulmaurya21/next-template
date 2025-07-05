import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start space-x-6">
            {footerLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-500 hover:text-primary text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 md:mt-0 text-center text-sm text-gray-500">
            &copy; {currentYear} MiFin VKYC. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
