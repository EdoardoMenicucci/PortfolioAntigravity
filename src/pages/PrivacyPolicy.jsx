import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="section-padding container-custom min-h-[80vh]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        
        <div className="space-y-6 text-text-secondary">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
            <p>
              Welcome to Edoardo Menicucci's portfolio. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
            <p>
              We may collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and services, when you participate in activities on the Website or otherwise when you contact us.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li><strong>Personal Data:</strong> Personally identifiable information, such as your name and email address, that you voluntarily give to us when you choose to participate in various activities related to the Website, such as using our contact form.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Use of Your Information</h2>
            <p>
              We may use information collected about you via the Website to:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>Respond to your inquiries and solve any potential issues you might have.</li>
              <li>Send you an email to communicate regarding your inquiry.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Contact Us</h2>
            <p>
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <p className="mt-2 text-accent">contact@edoardo.dev</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
