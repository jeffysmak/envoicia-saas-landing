import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  CreditCard,
  TrendingUp,
  Users,
  Globe,
  Smartphone,
  BarChart3,
  Clock,
  Shield
} from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "Professional Invoices",
    description: "Create stunning, customizable invoices in seconds with our intuitive template system.",
    badge: "Popular"
  },
  {
    icon: CreditCard,
    title: "Multiple Payment Options",
    description: "Accept payments via credit cards, bank transfers, and popular digital wallets.",
    badge: null
  },
  {
    icon: TrendingUp,
    title: "Real-time Analytics",
    description: "Track your revenue, outstanding payments, and business growth with detailed insights.",
    badge: "New"
  },
  {
    icon: Users,
    title: "Client Management",
    description: "Organize your clients, track their payment history, and manage relationships seamlessly.",
    badge: null
  },
  {
    icon: Globe,
    title: "Multi-currency Support",
    description: "Invoice clients worldwide with support for 100+ currencies and automatic tax calculations.",
    badge: null
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Manage your invoicing on the go with our fully-featured mobile applications.",
    badge: null
  },
  {
    icon: BarChart3,
    title: "Financial Reports",
    description: "Generate comprehensive financial reports for accounting and tax purposes.",
    badge: null
  },
  {
    icon: Clock,
    title: "Automated Reminders",
    description: "Set up automated payment reminders to reduce late payments and improve cash flow.",
    badge: null
  },
  {
    icon: Shield,
    title: "Secure & Compliant",
    description: "Bank-level encryption and compliance with global financial regulations.",
    badge: null
  }
]

export function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Manage Your Invoicing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful features designed to save you time, get you paid faster, and help you grow your business.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md bg-white"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    {feature.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {feature.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl text-gray-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-primary/5 rounded-2xl p-8 max-w-4xl mx-auto border border-primary/10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to transform your invoicing process?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of businesses that trust Envoicia for their billing needs.
              Start your free trial today - no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
              >
                View Pricing Plans
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}