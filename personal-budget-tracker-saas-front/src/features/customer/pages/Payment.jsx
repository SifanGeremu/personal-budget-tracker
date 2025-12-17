import React from 'react'
import { LucideLock , Award, Star, Zap, User, Mail, Phone, MapPin} from 'lucide-react'

const Payment = () => {
  return (
    <main className="flex-1 min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                <span>Secure Checkout</span>
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                <span>Powered by Chapa's trusted payment infrastructure</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-gray-900 text-white px-4 py-2 rounded-full">
            <LucideLock width="24" height="24" className="h-4 w-4" />
            <span className="text-sm font-medium">256-bit SSL</span>
          </div>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-gray-100 scale-90 md:scale-100">
          <div className="flex items-center justify-between scale-90 md:scale-100 -ml-5 md:ml-0">
            {/* Step 1 */}
            <div className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-500 bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg">
                  <span>1</span>
                </div>
                <div className="mt-3 text-center max-w-20">
                  <p className="text-sm font-semibold text-purple-600">Details</p>
                  <p className="text-xs text-gray-500 mt-1">Personal information</p>
                </div>
              </div>
              <div className="flex-1 h-1 mx-6 rounded-full transition-all duration-500 bg-gray-200"></div>
            </div>

            {/* Step 2 */}
            <div className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-500 bg-gray-200 text-gray-600">
                  <span>2</span>
                </div>
                <div className="mt-3 text-center max-w-20">
                  <p className="text-sm font-semibold text-gray-600">Method</p>
                  <p className="text-xs text-gray-500 mt-1">Payment selection</p>
                </div>
              </div>
              <div className="flex-1 h-1 mx-6 rounded-full transition-all duration-500 bg-gray-200"></div>
            </div>

            {/* Step 3 */}
            <div className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-500 bg-gray-200 text-gray-600">
                  <span>3</span>
                </div>
                <div className="mt-3 text-center max-w-20">
                  <p className="text-sm font-semibold text-gray-600">Review</p>
                  <p className="text-xs text-gray-500 mt-1">Confirm details</p>
                </div>
              </div>
              <div className="flex-1 h-1 mx-6 rounded-full transition-all duration-500 bg-gray-200"></div>
            </div>

            {/* Step 4 */}
            <div className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-500 bg-gray-200 text-gray-600">
                  <span>4</span>
                </div>
                <div className="mt-3 text-center max-w-20">
                  <p className="text-sm font-semibold text-gray-600">Complete</p>
                  <p className="text-xs text-gray-500 mt-1">Payment processing</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Card */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
          <div className="space-y-8">
            <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-3xl p-8 text-white">
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-xl flex items-center justify-center">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">Budget Tracker Pro</h3>
                  </div>
                  <p className="text-purple-100 text-lg font-medium">
                    Premium Monthly Subscription
                  </p>
                  <p className='flex items-center gap-2 mt-3'>{[...Array(5)].map((_, i) => (
                                          <Star 
                                          key={i}
                                          width="24" height="24"
                                          className="w-5 h-5 text-yellow-400 fill-current" 
                                          fill="currentColor"
                                          />
                                      ))} <span className='text-purple-200 text-sm ml-2'>Trusted by 10,000+ users</span></p>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">$99.99</span>
                    <span className="text-lg text-purple-200">/mo</span>
                  </div>
                  <p className="text-purple-100 text-sm mt-1">Cancel anytime</p>
                  <p className='flex items-center gap-2'><Zap className='h-4 w-4 text-yellow-400'/> <span className='text-xs text-purple-200'>Instant activation</span></p>
                </div>
              </div>
            </div>
            {/* Personal Info Form (truncated for brevity) */}
            <div className='space-y-6'>
                <h4 className='text-xl font-semibold text-gray-900 mb-6'>
                    Personal Information
                </h4>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <div className='space-y-2'>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                          <User className='h-4 w-4 text-gray-500'/>
                          <span >First Name</span>
                        </label>
                        <input class="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2
                         focus:ring-purple-500 focus:border-transparent focus:bg-white transition-all duration-300 
                         text-gray-900 placeholder-gray-500" placeholder="Enter your first name" type="text" value=""></input>
                    </div>

                    <div className='space-y-2'>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                          <User className='h-4 w-4 text-gray-500'/>
                          <span >Last Name</span>
                        </label>
                        <input className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2
                         focus:ring-purple-500 focus:border-transparent focus:bg-white transition-all duration-300 
                         text-gray-900 placeholder-gray-500" placeholder="Enter your last name" type="text" value=""></input>
                    </div>

                    <div className='space-y-2'>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                          <Mail className='h-4 w-4 text-gray-500'/>
                          <span >Email Address</span>
                        </label>
                        <input class="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2
                         focus:ring-purple-500 focus:border-transparent focus:bg-white transition-all duration-300 
                         text-gray-900 placeholder-gray-500" placeholder="Enter your email addresse" type="email" value=""></input>
                    </div>

                    <div className='space-y-2'>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                          <Phone className='h-4 w-4 text-gray-500'/>
                          <span >Phone Number</span>
                        </label>
                        <input className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:bg-white transition-all duration-300 text-gray-900 placeholder-gray-500" placeholder="+251 9XX XXX XXX"  type="tel" value=""/>
                    </div>
                </div>

                <div className="space-y-2 mt-6" >
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <MapPin className='h-4 w-4 text-gray-500'/>
                    <span >Address</span></label>
                    <input className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500 
                    focus:border-transparent focus:bg-white transition-all duration-300 text-gray-900 placeholder-gray-500" placeholder="Enter your address"  type="text" value=""/>
                </div>
            </div>
          </div>
          <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-100" >
          <div></div>
          <button disabled="1" className="px-12 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl font-semibold shadow-xl
           hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-xl" >
            <span className="flex items-center gap-2">Continue</span>
          </button>
        </div>
        </div>
        
      </div>
    </main>
  )
}

export default Payment
