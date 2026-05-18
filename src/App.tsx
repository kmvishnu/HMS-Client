import AppRouter from './routes/AppRouter';
import Navbar from './components/layout/Navbar';
import GlobalErrorBoundary from './components/GlobalErrorBoundary';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900">
      <GlobalErrorBoundary>
        <Navbar />
        <main className="flex-grow">
          <AppRouter />
        </main>
      </GlobalErrorBoundary>
      <footer className="bg-slate-50 py-16 border-t border-slate-100 mt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-display font-bold tracking-tight text-slate-900">
              BookMyStay<span className="text-primary-600">.</span>
            </span>
            <p className="mt-4 text-slate-500 max-w-sm leading-relaxed">
              Experience the world with BookMyStay. We provide premium stays and unforgettable experiences in the world's most beautiful locations.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">Company</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-primary-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-primary-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Safety</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-200/60 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <div>
            &copy; {new Date().getFullYear()} BookMyStay - Premium Hotel Booking. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            Built with ❤️ by <a href="https://kmvishnu.in" target="_blank" rel="noreferrer" className="font-bold text-slate-700 hover:text-primary-600 transition-colors">Vishnu KM</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
