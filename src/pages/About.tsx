import { motion } from 'motion/react';
import { Shield, Zap, Heart, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6">About TokSave</h1>
        <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
          We are dedicated to providing the fastest and most reliable way to save your favorite TikTok content.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-zinc-900">Our Mission</h2>
          <p className="text-zinc-600 leading-relaxed">
            TokSave was created with a simple goal: to help users download TikTok videos without watermarks easily and for free. 
            We believe that content creators and fans should have the tools to save and repurpose content for their own creative projects or offline viewing.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Our platform is built using the latest web technologies to ensure a smooth, fast, and secure experience across all devices, from desktops to smartphones.
          </p>
        </div>
        <div className="bg-rose-50 rounded-3xl p-8 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: Shield, label: 'Secure' },
              { icon: Zap, label: 'Fast' },
              { icon: Heart, label: 'Free' },
              { icon: Globe, label: 'Global' }
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <item.icon className="h-6 w-6 text-rose-600" />
                </div>
                <span className="font-bold text-zinc-900">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-zinc-900 text-white rounded-3xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-2 text-rose-400">High Quality</h3>
            <p className="text-zinc-400">Download videos in their original resolution without any quality loss.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 text-rose-400">No Software</h3>
            <p className="text-zinc-400">Everything works in your browser. No need to install apps or extensions.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 text-rose-400">Privacy First</h3>
            <p className="text-zinc-400">We don't store your downloaded videos or track your personal information.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
