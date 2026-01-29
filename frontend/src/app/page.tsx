import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to Gaming Hub
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Play games, compete in tournaments, and connect with friends
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            href="/register"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-lg font-semibold"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="px-8 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 text-lg font-semibold"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-3">🎮 Play Games</h3>
          <p className="text-gray-600">
            Enjoy classic games like Pong and Chess with real-time multiplayer support.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-3">🏆 Tournaments</h3>
          <p className="text-gray-600">
            Compete in tournaments, climb the leaderboards, and prove your skills.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-3">👥 Social</h3>
          <p className="text-gray-600">
            Connect with friends, chat in real-time, and track your progress.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8">
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">1,000+</div>
            <div className="text-lg">Active Players</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">50+</div>
            <div className="text-lg">Tournaments</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">10K+</div>
            <div className="text-lg">Games Played</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">24/7</div>
            <div className="text-lg">Available</div>
          </div>
        </div>
      </div>
    </div>
  );
}
