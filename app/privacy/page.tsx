import { Metadata } from 'next';

// Update this when the policy changes (section 12 says changes get a new effective date).
const EFFECTIVE_DATE = 'December 28, 2026';

export const metadata: Metadata = {
    title: 'Privacy Policy | Laramie 24x7',
    description: 'How LARAMIE247 INC collects and uses information on laramie247.com and its online services.',
};

const linkClass = 'text-primary-dark underline hover:text-accent break-words';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="mb-10">
            <h2 className="text-xl md:text-2xl font-bold text-primary-dark mb-4">{title}</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">{children}</div>
        </section>
    );
}

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-gray-50 py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white rounded-xl shadow-lg p-6 md:p-12">
                    <header className="mb-10 border-b border-gray-200 pb-8">
                        <h1 className="text-3xl md:text-5xl font-bold text-primary-dark mb-3">Privacy Policy</h1>
                        <p className="text-lg text-gray-700 font-semibold">LARAMIE247 INC (Laramie 24X7)</p>
                        <p className="text-gray-500 mt-1">Effective date: {EFFECTIVE_DATE}</p>
                        <p className="text-gray-700 leading-relaxed mt-6">
                            LARAMIE247 INC is a nonprofit community media organization in Laramie, Wyoming. This policy explains what information we collect and how we use it.
                        </p>
                    </header>

                    <Section title="1. What this covers">
                        <p>
                            This policy covers laramie247.com and our online services on its subdomains, including ScriptRoom (scripts.laramie247.com). Our streaming site and Roku channel also have their own policy at{' '}
                            <a href="https://rtmp.laramie247.com/privacy" className={linkClass}>https://rtmp.laramie247.com/privacy</a>. For those services, that policy applies if the two differ.
                        </p>
                    </Section>

                    <Section title="2. Information we collect">
                        <p><strong>Visiting our website:</strong> You can browse without an account. Our servers and hosting providers receive basic technical information, such as your IP address and browser type, to deliver and secure the site.</p>
                        <p><strong>Contacting us:</strong> Our contact form uses Google Forms. We receive what you enter, such as your name, contact details and message.</p>
                        <p><strong>Memberships and donations:</strong> Memberships are handled by Zeffy and online donations by PayPal. They process your payment under their own privacy policies. We do not receive your full card number. We may receive your name, contact details, and the amount and date of your payment.</p>
                        <p><strong>Newsletters:</strong> If you receive our newsletter, we use your name and email address to send it. You can ask us to stop at any time.</p>
                        <p><strong>Team, client and guest accounts:</strong> Some services require sign-in. For these we keep your name, email address, access level, sign-in records and the work you create or upload.</p>
                    </Section>

                    <Section title="3. ScriptRoom and Google sign-in">
                        <p>ScriptRoom is the scriptwriting tool for our team and invited guests. When you sign in with Google, we receive your name, email address and profile picture. We do not receive your Google password, and we do not access your Gmail, Drive, calendar or contacts.</p>
                        <p>We use this information only to sign you in, set your access level, and show your name and picture to people you work with. We do not sell it, use it for advertising, or use it to train artificial intelligence models.</p>
                        <p>ScriptRoom also stores the scripts, comments and production information its users enter. This can include contact details for people being considered for or cast in a production. Only producers and administrators can see those contact details.</p>
                    </Section>

                    <Section title="4. How we use information">
                        <p>We use information to:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>run, secure and improve our services</li>
                            <li>answer messages and provide support</li>
                            <li>manage memberships, donations and receipts</li>
                            <li>send newsletters and updates you asked for</li>
                            <li>produce our programs</li>
                            <li>meet legal, tax and accounting requirements</li>
                        </ul>
                    </Section>

                    <Section title="5. Cookies">
                        <p>Services that require sign-in use cookies to keep you signed in. Your browser may also store preferences. We do not use advertising cookies on our website.</p>
                    </Section>

                    <Section title="6. When we share information">
                        <p>We do not sell or rent personal information. We share it only:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>with companies that provide services to us, such as hosting, email, form and payment providers</li>
                            <li>when the law requires it</li>
                            <li>to protect people&apos;s safety, our rights or our services</li>
                            <li>with your permission</li>
                        </ul>
                    </Section>

                    <Section title="7. Other websites">
                        <p>We link to services such as Zeffy, PayPal, Google, Facebook, YouTube, Discord and Roku. Their own privacy policies apply when you use them.</p>
                    </Section>

                    <Section title="8. How long we keep information">
                        <p>We keep personal information only as long as we need it for the purposes above or as the law requires. Donation and membership records may be kept longer for tax and accounting reasons. Deleted information may remain in backups until they expire.</p>
                    </Section>

                    <Section title="9. Security">
                        <p>We use reasonable safeguards, including encrypted connections and limits on who can see information. No online service can be guaranteed completely secure.</p>
                    </Section>

                    <Section title="10. Your choices">
                        <p>
                            You can ask to see, correct or delete your personal information, or to stop receiving our emails. Write to{' '}
                            <a href="mailto:support@laramie247.com" className={linkClass}>support@laramie247.com</a>. We may need to confirm your identity, and we may have to keep some records by law.
                        </p>
                        <p>
                            You can remove ScriptRoom&apos;s access to your Google account at{' '}
                            <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer" className={linkClass}>https://myaccount.google.com/connections</a>. To delete your ScriptRoom account information, email us.
                        </p>
                    </Section>

                    <Section title="11. Children">
                        <p>Our services are for a general audience. We do not knowingly collect personal information online from children under 13. If you believe a child has given us information, contact us and we will delete it.</p>
                    </Section>

                    <Section title="12. Changes">
                        <p>We will post any changes on this page with a new effective date.</p>
                    </Section>

                    <Section title="13. Contact">
                        <address className="not-italic">
                            LARAMIE247 INC<br />
                            Laramie, Wyoming<br />
                            <a href="mailto:support@laramie247.com" className={linkClass}>support@laramie247.com</a>
                        </address>
                    </Section>
                </div>
            </div>
        </main>
    );
}
