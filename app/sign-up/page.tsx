import { SignUp } from '@clerk/nextjs'
import { Card } from '@/components/ui/card'

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">Envoicia</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create your account
          </h1>
          <p className="text-gray-600">
            Start your free trial and transform your invoicing
          </p>
        </div>

        <Card className="p-6 shadow-lg">
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary:
                  'bg-primary hover:bg-primary/90 text-sm normal-case',
                footerActionLink:
                  'text-primary hover:text-primary/80',
                socialButtonsBlockButton:
                  'border border-gray-300 hover:bg-gray-50',
                socialButtonsBlockButtonText:
                  'text-gray-700'
              }
            }}
            redirectUrl="/dashboard"
            signInUrl="/sign-in"
          />
        </Card>

        <p className="text-center text-sm text-gray-600 mt-6">
          By creating an account, you agree to our{" "}
          <a href="#terms" className="text-primary hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#privacy" className="text-primary hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}