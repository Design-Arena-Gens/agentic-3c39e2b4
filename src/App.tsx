import './App.css'
import { Cat, Fish, Sparkles, Moon, Sun, Zap } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-100">
      <header className="bg-orange-600 text-white py-8 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Cat size={48} />
            <h1 className="text-5xl font-bold">The Meow Times</h1>
            <Cat size={48} />
          </div>
          <p className="text-center text-xl italic">The Only Newsletter Worth Your Nine Lives</p>
          <p className="text-center text-sm mt-2 opacity-90">Issue #42 | Caturday Edition</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <article className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-center gap-2 text-orange-600 mb-4">
            <Sparkles size={24} />
            <h2 className="text-3xl font-bold">BREAKING MEWS</h2>
          </div>
          <img 
            src="/images/cat1.jpg" 
            alt="Orange tabby cat looking majestic" 
            className="w-full h-96 object-cover rounded-lg mb-4"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/800x400/orange/white?text=Majestic+Cat'
            }}
          />
          <h3 className="text-2xl font-semibold mb-3">Local Cat Discovers New Napping Spot, Refuses to Share Location</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            In what experts are calling "the find of the century," a local feline has reportedly discovered the most comfortable napping spot in existence. When pressed for details, the cat simply stretched, yawned, and walked away with its tail held high. Sources close to the situation report the spot may involve a sunbeam, a soft blanket, and the perfect temperature gradient.
          </p>
          <p className="text-gray-700 leading-relaxed">
            "I've never seen anything like it," said one witness. "The cat looked so peaceful, so content. We may never know where this magical place is, but we can only dream." The cat was unavailable for comment, as it was busy sleeping.
          </p>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-center gap-2 text-blue-600 mb-4">
            <Fish size={24} />
            <h2 className="text-3xl font-bold">FOOD & DINING</h2>
          </div>
          <img 
            src="/images/cat2.jpg" 
            alt="Cat enjoying a meal" 
            className="w-full h-96 object-cover rounded-lg mb-4"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/800x400/blue/white?text=Dining+Cat'
            }}
          />
          <h3 className="text-2xl font-semibold mb-3">Restaurant Review: The Kitchen Floor at 3 AM</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            ⭐⭐⭐⭐⭐ Five Paws! This hidden gem offers an exclusive dining experience available only during the witching hours. The ambiance is perfect - dim lighting, complete silence except for the gentle hum of the refrigerator, and the thrill of potentially waking your humans.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Menu Highlights:</strong> Whatever fell behind the stove last week, that one kibble that rolled under the fridge, mysterious crumbs of unknown origin, and if you're lucky, a midnight snack your human left unattended.
          </p>
          <p className="text-gray-700 leading-relaxed">
            <strong>Pro Tip:</strong> Meowing loudly enhances the flavor profile and may result in fresh food being served. Highly recommended for the adventurous feline palate.
          </p>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-center gap-2 text-purple-600 mb-4">
            <Moon size={24} />
            <h2 className="text-3xl font-bold">LIFESTYLE</h2>
          </div>
          <h3 className="text-2xl font-semibold mb-3">10 Ways to Assert Dominance Over Your Household</h3>
          <div className="space-y-3 text-gray-700">
            <div className="flex gap-3">
              <span className="font-bold text-purple-600">1.</span>
              <p>Sit on any paper, laptop, or book your human is trying to use. Your presence is more important than their "work."</p>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-purple-600">2.</span>
              <p>Knock things off tables while maintaining direct eye contact. This establishes you as the alpha.</p>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-purple-600">3.</span>
              <p>Demand to be let out, then immediately demand to be let back in. Repeat until humans understand who's really in charge.</p>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-purple-600">4.</span>
              <p>Sleep in the exact center of the bed, forcing humans to contort around your royal form.</p>
            </div>
            <div className="flex gap-3">
              <span className="font-bold text-purple-600">5.</span>
              <p>Ignore expensive toys in favor of cardboard boxes and plastic bags. This teaches humans about true value.</p>
            </div>
          </div>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-center gap-2 text-green-600 mb-4">
            <Sun size={24} />
            <h2 className="text-3xl font-bold">WELLNESS</h2>
          </div>
          <img 
            src="/images/cat4.jpg" 
            alt="Relaxed cat in sunbeam" 
            className="w-full h-96 object-cover rounded-lg mb-4"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/800x400/green/white?text=Zen+Cat'
            }}
          />
          <h3 className="text-2xl font-semibold mb-3">The Art of the Perfect Stretch: A Comprehensive Guide</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every cat knows that stretching is not just a physical activity - it's a lifestyle, an art form, and a statement. Whether you're waking from a 16-hour nap or simply want to show off your flexibility, proper stretching technique is essential.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>The Classic Front Stretch:</strong> Extend your front paws as far forward as possible while keeping your hindquarters elevated. Hold for maximum dramatic effect. Bonus points if you do this directly in front of someone walking.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>The Full Body Extension:</strong> Stretch every single muscle from whisker to tail tip. Make yourself as long as physically possible. This is best performed in doorways or on stairs.
          </p>
          <p className="text-gray-700 leading-relaxed">
            <strong>The Twist and Yawn Combo:</strong> Advanced technique. Combine a luxurious stretch with a jaw-cracking yawn that shows all your teeth. This move commands respect and admiration.
          </p>
        </article>

        <article className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-center gap-2 text-red-600 mb-4">
            <Zap size={24} />
            <h2 className="text-3xl font-bold">ENTERTAINMENT</h2>
          </div>
          <h3 className="text-2xl font-semibold mb-3">The Zoomies: Why 2 AM is Prime Time for Parkour</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Scientists remain baffled, but cats worldwide agree: there's something magical about 2 AM that makes it the perfect time for high-speed racing through the house. The phenomenon, commonly known as "the zoomies," transforms even the laziest feline into a parkour master.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Popular activities include: racing up and down hallways at maximum velocity, launching off furniture like it's a springboard, attacking invisible enemies, and performing death-defying leaps that would make Olympic athletes jealous.
          </p>
          <p className="text-gray-700 leading-relaxed">
            "It's not just exercise," explains Dr. Whiskers, a leading expert in feline behavior. "It's about expressing your wild nature, asserting your nocturnal heritage, and reminding your humans that you're a fierce predator - even if you did just spend six hours sleeping in a sunbeam."
          </p>
        </article>

        <div className="bg-orange-100 border-l-4 border-orange-600 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-bold mb-3 text-orange-800">📮 Letters to the Editor</h3>
          <div className="space-y-4">
            <div className="bg-white p-4 rounded">
              <p className="text-gray-700 italic mb-2">"Dear Meow Times, my human keeps trying to give me baths. How do I make this stop?"</p>
              <p className="text-gray-600 text-sm">- Soggy in Seattle</p>
              <p className="text-gray-700 mt-2"><strong>Editor's Response:</strong> Have you tried the classic "become liquid and impossible to hold" technique? Also, strategic deployment of claws usually gets the message across.</p>
            </div>
            <div className="bg-white p-4 rounded">
              <p className="text-gray-700 italic mb-2">"Why does my human insist on petting me when I'm clearly busy staring at the wall?"</p>
              <p className="text-gray-600 text-sm">- Focused in Phoenix</p>
              <p className="text-gray-700 mt-2"><strong>Editor's Response:</strong> Humans simply don't understand the importance of wall-staring. We recommend a firm bite (gentle, but meaningful) to establish boundaries.</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-3">🐾 Subscribe to The Meow Times 🐾</h3>
          <p className="mb-4">Get the latest cat news delivered straight to your favorite napping spot!</p>
          <p className="text-sm opacity-90">Payment accepted in treats, chin scratches, and cardboard boxes.</p>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-6 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-2">© 2025 The Meow Times. All rights reserved.</p>
          <p className="text-sm text-gray-400">Published by cats, for cats. Humans may read at their own risk.</p>
          <div className="flex justify-center gap-4 mt-4">
            <Cat size={20} />
            <Fish size={20} />
            <Moon size={20} />
            <Sparkles size={20} />
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
