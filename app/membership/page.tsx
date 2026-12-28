import TierCard from "@/components/TierCard";
import { membershipSignupUrl, tiers } from "@/data/membershipTiers";

export default function MembershipPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary-dark mb-4">
                        Join the Laramie247 Community
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Become a Laramie247 member and stay close to what&apos;s happening in Laramie.
                        Your membership helps share local events, highlight neighborhood stories,
                        and connect residents, organizers, and small businesses.
                    </p>
                    <a href={membershipSignupUrl} className="inline-block mt-6 bg-primary hover:bg-primary-dark text-white text-lg font-bold py-3 px-8 rounded-full transition-colors">
                        Choose a Membership on Zeffy
                    </a>
                    <p className="mt-4 text-gray-600">
                        View current membership prices and benefits on Zeffy and sign up there.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {tiers.map((tier, index) => (
                        <TierCard
                            key={index}
                            title={tier.title}
                            slug={tier.slug}
                            price={tier.price}
                            benefits={tier.benefits}
                            imageUrl={tier.heroImage}
                            imagePosition={tier.imagePosition}
                            previousTier={index > 0 ? tiers[index - 1].title : undefined}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}
