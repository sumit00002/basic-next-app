// import Link from 'next/link';
// import { Shield, Twitter, Github, Linkedin, Mail } from 'lucide-react';

// export default function Footer() {
//   const footerLinks = {
//     Product: [
//       { name: 'Features', href: '#features' },
//       { name: 'How It Works', href: '#how-it-works' },
//       { name: 'Security', href: '#' },
//       { name: 'Pricing', href: '#' },
//     ],
//     Company: [
//       { name: 'About Us', href: '#' },
//       { name: 'Blog', href: '#' },
//       { name: 'Careers', href: '#' },
//       { name: 'Contact', href: '#' },
//     ],
//     Support: [
//       { name: 'Documentation', href: '#' },
//       { name: 'Help Center', href: '#' },
//       { name: 'Status', href: '#' },
//       { name: 'Community', href: '#' },
//     ],
//     Legal: [
//       { name: 'Privacy Policy', href: '#' },
//       { name: 'Terms of Service', href: '#' },
//       { name: 'Cookie Policy', href: '#' },
//       { name: 'License', href: '#' },
//     ],
//   };

//   const socialLinks = [
//     { icon: Twitter, href: '#', label: 'Twitter' },
//     { icon: Github, href: '#', label: 'GitHub' },
//     { icon: Linkedin, href: '#', label: 'LinkedIn' },
//     { icon: Mail, href: '#', label: 'Email' },
//   ];

//   return (
//     <footer className="bg-slate-950 border-t border-slate-800">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Main Footer */}
//         <div className="py-16 grid grid-cols-1 md:grid-cols-5 gap-12">
//           {/* Brand */}
//           <div className="md:col-span-2">
//             <Link href="/" className="flex items-center gap-2 mb-4">
//               <div className="w-9 h-9 bg-linear-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
//                 <Shield className="w-5 h-5 text-white" />
//               </div>
//               <span className="text-xl font-bold text-white">SecureAuth</span>
//             </Link>
//             <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
//               A comprehensive authentication solution built for modern web applications. Secure, fast, and easy to integrate.
//             </p>

//             {/* Social Links */}
//             <div className="flex gap-3 mt-6">
//               {socialLinks.map((social, i) => (
//                 <a
//                   key={i}
//                   href={social.href}
//                   aria-label={social.label}
//                   className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition"
//                 >
//                   <social.icon className="w-4 h-4" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Links */}
//           {Object.entries(footerLinks).map(([category, links]) => (
//             <div key={category}>
//               <h3 className="text-white font-semibold mb-4">{category}</h3>
//               <ul className="space-y-3">
//                 {links.map((link) => (
//                   <li key={link.name}>
//                     <Link
//                       href={link.href}
//                       className="text-slate-500 hover:text-white text-sm transition"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         {/* Bottom Bar */}
//         <div className="py-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
//           <p className="text-slate-500 text-sm">
//             © {new Date().getFullYear()} SecureAuth. All rights reserved.
//           </p>
//           <div className="flex items-center gap-6 text-sm">
//             <Link href="#" className="text-slate-500 hover:text-white transition">
//               Privacy
//             </Link>
//             <Link href="#" className="text-slate-500 hover:text-white transition">
//               Terms
//             </Link>
//             <Link href="#" className="text-slate-500 hover:text-white transition">
//               Cookies
//             </Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


import Link from 'next/link';
import { Shield, Twitter, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'How It Works', href: '#how-it-works' },
      { name: 'Security', href: '#' },
      { name: 'Pricing', href: '#' },
    ],
    Company: [
      { name: 'About Us', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    Support: [
      { name: 'Documentation', href: '#' },
      { name: 'Help Center', href: '#' },
      { name: 'Status', href: '#' },
      { name: 'Community', href: '#' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'License', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-linear-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">SecureAuth</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              A comprehensive authentication solution built for modern web applications. Secure, fast, and easy to integrate.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-500 hover:text-white text-sm transition"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} SecureAuth. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="#" className="text-slate-500 hover:text-white transition">
              Privacy
            </Link>
            <Link href="#" className="text-slate-500 hover:text-white transition">
              Terms
            </Link>
            <Link href="#" className="text-slate-500 hover:text-white transition">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}