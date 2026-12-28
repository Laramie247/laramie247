import { Metadata } from 'next';
import Link from 'next/link';

// Update this when the terms change (section 17 says changes get a new effective date).
const EFFECTIVE_DATE = 'December 28, 2026';

export const metadata: Metadata = {
    title: 'Terms of Service | Laramie 24x7',
    description: 'The terms that apply when you use laramie247.com, our streaming site, Roku channel, ScriptRoom and our other online services.',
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

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-gray-50 py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="bg-white rounded-xl shadow-lg p-6 md:p-12">
                    <header className="mb-10 border-b border-gray-200 pb-8">
                        <h1 className="text-3xl md:text-5xl font-bold text-primary-dark mb-3">Terms of Service</h1>
                        <p className="text-lg text-gray-700 font-semibold">LARAMIE247 INC (Laramie 24X7)</p>
                        <p className="text-gray-500 mt-1">Effective date: {EFFECTIVE_DATE}</p>
                        <p className="text-gray-700 leading-relaxed mt-6">
                            These terms apply when you use any service of Laramie247 Inc. (&quot;we&quot;, &quot;us&quot;): our website at laramie247.com, our streaming site at rtmp.laramie247.com and our Roku channel, ScriptRoom (scripts.laramie247.com), and our other online tools and services on laramie247.com and its subdomains (together, &quot;the services&quot;). By using the services, you agree to these terms. If you don&apos;t agree, please don&apos;t use them.
                        </p>
                    </header>

                    <Section title="1. Our services">
                        <p>Some of our services are open to everyone, such as our website, streaming site and Roku channel. Others, such as ScriptRoom and our production tools, are only for our team, our clients and people we invite.</p>
                    </Section>

                    <Section title="2. Watching our programs">
                        <p>Our streaming site and Roku channel are free and don&apos;t require an account. Commercials from our sponsors play before on-demand episodes to keep them free.</p>
                        <p>You may watch our programs for your own personal, non-commercial use. You may not copy, record, rebroadcast, re-stream, sell or publicly show our programs, or embed our streams in another site or app, without our written permission. Share links to our pages any time.</p>
                    </Section>

                    <Section title="3. Accounts">
                        <p>Some services require you to sign in. We give access to team members, clients and invited guests, and we decide what each account can do.</p>
                        <p>Keep your sign-in, stream keys and other access details to yourself, and don&apos;t let anyone else use your account. Tell us right away at{' '}
                            <a href="mailto:support@laramie247.com" className={linkClass}>support@laramie247.com</a> if you think someone else has used it.</p>
                        <p>We may change or remove your access, for example when your role with us ends or if you break these terms.</p>
                    </Section>

                    <Section title="4. Content you provide">
                        <p>Unless a separate agreement with us says otherwise, you keep ownership of the scripts, comments, files and other material you create or upload. You give us permission to store, copy, edit and use that material to run our services and to produce, stream and broadcast the programs it is part of.</p>
                        <p>Only upload material that you have the right to share. Don&apos;t upload anything unlawful, or anyone else&apos;s personal information without their permission. Contact details for cast and crew in ScriptRoom may be used only for the production they were added for.</p>
                    </Section>

                    <Section title="5. Memberships and donations">
                        <p>Memberships are handled by Zeffy and online donations by PayPal, under their own terms. Membership levels and benefits are described on our{' '}
                            <Link href="/membership" className={linkClass}>Membership</Link> page and may change.</p>
                        <p>Laramie247 Inc. is a 501(c)(3) nonprofit organization. For questions about a payment, a receipt or a refund, email{' '}
                            <a href="mailto:support@laramie247.com" className={linkClass}>support@laramie247.com</a>.</p>
                    </Section>

                    <Section title="6. Productions for clients">
                        <p>If we produce, stream or host programs for your organization, our agreement with you covers that work. These terms apply to your use of our online tools. If the two differ, the agreement applies.</p>
                    </Section>

                    <Section title="7. Our content">
                        <p>The programs, logos, software and other material on the services belong to Laramie247 Inc. or to the people and organizations who license them to us, and are protected by copyright and trademark law. These terms don&apos;t give you any ownership of them.</p>
                    </Section>

                    <Section title="8. Acceptable use">
                        <p>Please don&apos;t:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>interfere with the services or try to get around their security</li>
                            <li>access parts of the services that aren&apos;t public or that your account doesn&apos;t allow</li>
                            <li>use automated tools to download content</li>
                            <li>upload harmful software, or use the services to harass anyone, send spam or break the law</li>
                        </ul>
                    </Section>

                    <Section title="9. Availability and changes">
                        <p>Live programs can be interrupted, and shows and episodes may be added, changed or removed at any time. We may change or stop any service, in whole or in part, without notice.</p>
                    </Section>

                    <Section title="10. Third parties">
                        <p>Some services rely on other companies, such as Roku, Google, Zeffy and PayPal, and their own terms apply when you use them. Your Roku device and its software are provided by Roku, Inc. under Roku&apos;s own terms. Commercials are provided by our sponsors, who are responsible for their own claims and offers.</p>
                    </Section>

                    <Section title="11. Disclaimer">
                        <p>The services are provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind, to the fullest extent the law allows. Views expressed by guests and on-air personalities are their own.</p>
                    </Section>

                    <Section title="12. Limitation of liability">
                        <p>To the fullest extent the law allows, Laramie247 Inc. isn&apos;t liable for any indirect, incidental or consequential damages arising from your use of the services. Our total liability for any claim relating to the services is limited to $100.</p>
                    </Section>

                    <Section title="13. Ending your use">
                        <p>You can stop using the services at any time. We may suspend or end your access if you break these terms or if we need to protect the services or other people.</p>
                    </Section>

                    <Section title="14. Privacy">
                        <p>Our{' '}
                            <Link href="/privacy" className={linkClass}>Privacy Policy</Link> explains what information we collect and how we use it.</p>
                    </Section>

                    <Section title="15. Streaming site terms">
                        <p>Our streaming site and Roku channel also have their own terms at{' '}
                            <a href="https://rtmp.laramie247.com/terms" className={linkClass}>https://rtmp.laramie247.com/terms</a>. For those services, those terms apply if the two differ.</p>
                    </Section>

                    <Section title="16. Governing law">
                        <p>These terms are governed by the laws of the State of Wyoming, without regard to its conflict-of-law rules.</p>
                    </Section>

                    <Section title="17. Changes to these terms">
                        <p>If we change these terms, we&apos;ll post the new version here with a new effective date. Using the services after that means you accept the changes.</p>
                    </Section>

                    <Section title="18. Contact">
                        <address className="not-italic">
                            LARAMIE247 INC<br />
                            Laramie, Wyoming<br />
                            <a href="mailto:support@laramie247.com" className={linkClass}>support@laramie247.com</a>
                        </address>
                        <p>We usually reply within one business day.</p>
                    </Section>
                </div>
            </div>
        </main>
    );
}
