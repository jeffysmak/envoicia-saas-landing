import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, Star, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useClerk } from "@clerk/nextjs"

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for freelancers and small businesses just getting started.",
    price: "$0",
    period: "forever",
    badge: null,
    features: [
      "Up to 3 invoices per month",
      "Basic invoice templates",
      "Email support",
      "Client management (up to 10)",
      "Mobile app access",
      "Basic analytics"
    ],
    excluded: [
      "Custom branding",
      "Automated reminders",
      "Multi-currency support",
      "API access"
    ],
    cta: "Start Free",
    popular: false
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses that need more advanced features.",
    price: "$19",
    period: "per month",
    badge: "Most Popular",
    features: [
      "Unlimited invoices",
      "Premium invoice templates",
      "Priority email support",
      "Unlimited clients",
      "Advanced analytics & reports",
      "Automated payment reminders",
      "Multi-currency support",
      "Custom branding",
      "Mobile & desktop apps"
    ],
    excluded: [
      "API access",
      "White-label solution"
    ],
    cta: "Start 14-day Trial",
    popular: true
  },
  {
    name: "Enterprise",
    description: "Complete solution for large organizations with complex needs.",
    price: "$49",
    period: "per month",
    badge: "Best Value",
    features: [
      "Everything in Professional",
      "Advanced API access",
      "White-label solution",
      "Dedicated account manager",
      "Custom integrations",
      "Advanced security features",
      "Priority phone support",
      "Custom workflows",
      "SLA guarantee"
    ],
    excluded: [],
    cta: "Contact Sales",
    popular: false
  }
]

export function Pricing() {
  const { openSignUp } = useClerk()

  const handleSignUpClick = () => {
    openSignUp({
      redirectUrl: '/dashboard'
    })
  }
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your business. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`relative group ${
                plan.popular
                  ? "ring-2 ring-primary shadow-lg scale-105 hover:shadow-xl transition-all duration-300"
                  : "shadow-md hover:shadow-lg transition-all duration-300"
              } bg-white`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-2 font-semibold">
                    <Star className="w-4 h-4 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-gray-600 mt-2">
                  {plan.description}
                </CardDescription>

                <div className="mt-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {plan.price !== "$0" && (
                      <span className="text-gray-600 ml-1">/{plan.period}</span>
                    )}
                  </div>
                  {plan.price === "$0" && (
                    <span className="text-gray-600">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* CTA Button */}
                <Button
                  className={`w-full mb-8 ${
                    plan.popular
                      ? "bg-primary hover:bg-primary/90 text-white"
                      : "bg-gray-900 hover:bg-gray-800 text-white"
                  }`}
                  size="lg"
                  onClick={plan.name === "Enterprise" ? undefined : handleSignUpClick}
                  asChild={plan.name === "Enterprise"}
                >
                  {plan.name === "Enterprise" ? (
                    <Link href="/contact">
                      {plan.cta}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  ) : (
                    <>
                      {plan.cta}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>

                {/* Features List */}
                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}

                  {plan.excluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start opacity-50">
                      <div className="w-5 h-5 border-2 border-gray-300 rounded-full mr-3 mt-0.5 flex-shrink-0"></div>
                      <span className="text-gray-500 text-sm line-through">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Information */}
        <div className="text-center mt-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span>30-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-500" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>

        {/* FAQ CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Have questions about our pricing?{" "}
            <a href="#contact" className="text-primary hover:underline font-semibold">
              Contact our sales team
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}