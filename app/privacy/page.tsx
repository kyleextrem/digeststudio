import React from 'react';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    title: 'Privacy Policy',
    description: 'Our privacy policy and how we handle your data at Digest Studio.',
    path: '/privacy',
});

const PrivacyPage: React.FC = () => {
    return (
        <div className="pt-32 pb-24 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-h1 font-heading font-bold mb-12">Privacy Policy</h1>

                <div className="prose prose-lg max-w-none text-accent/70 space-y-8">
                    <section>
                        <h2 className="text-3xl font-heading font-bold text-accent mb-4">1. Introduction</h2>
                        <p>
                            At Digest Studio, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-3xl font-heading font-bold text-accent mb-4">2. The Data We Collect</h2>
                        <p>
                            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-4">
                            <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                            <li><strong>Contact Data</strong> includes email address and telephone numbers.</li>
                            <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
                            <li><strong>Usage Data</strong> includes information about how you use our website, products and services.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-3xl font-heading font-bold text-accent mb-4">3. How We Use Your Data</h2>
                        <p>
                            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-4">
                            <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                            <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                            <li>Where we need to comply with a legal obligation.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-3xl font-heading font-bold text-accent mb-4">4. Data Security</h2>
                        <p>
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-3xl font-heading font-bold text-accent mb-4">5. Cookies</h2>
                        <p>
                            Optional analytics cookies (Google Analytics) and advertising measurement cookies (Meta Pixel and Google Ads) stay off unless you allow them. You can change your choice at any time using Cookie preferences in the footer.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-3xl font-heading font-bold text-accent mb-4">6. Contact Us</h2>
                        <p>
                            If you have any questions about this privacy policy or our privacy practices, please contact us at:
                        </p>
                        <p className="font-bold mt-2">Email: info@digeststudio.com.au</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPage;
