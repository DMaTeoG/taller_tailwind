export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8 font-sans">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-5">

        {/* Main content container (4/5 width on medium screens) */}
        <div className="flex flex-col gap-8 md:col-span-4">
          
          {/* Main Article Card */}
          <div className="flex w-full overflow-hidden rounded-2xl bg-white shadow-md">
            <img 
              src="/lamp.png"
              alt="lamp"
              className="h-auto w-2/5 object-cover" 
            />
            <div className="flex w-3/5 flex-col justify-between p-6">
              <div>
                <h2 className="text-2xl font-bold leading-tight text-slate-800">
                  Green plants are going to Extinct about 500 times faster than they should, Study finds
                </h2>
                <p className="mt-3 text-sm text-slate-500">
                  If you are the sort of person who just can not keep a plant alive, you are not alone according to a new study published June 10 in the journal Nature, which finds that...
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Alexander Parkinson" className="h-10 w-10 rounded-full" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Alexander Parkinson</p>
                    <p className="text-xs text-slate-400">Jun 20, 2019</p>
                  </div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-slate-400 hover:text-indigo-500"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
              </div>
            </div>
          </div>

          {/* Lower row with the shifted components */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

            {/* Left Column (with the coffee card) */}
            <div className="flex flex-col gap-8">
              <div className="overflow-hidden rounded-2xl bg-white shadow-md">
                <img src="/coffee.jpg" alt="Morning Coffee" className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h2 className="text-lg font-bold text-slate-800">
                    How to make the perfect morning coffee, according to the Science
                  </h2>
                  <div className="mt-4 flex items-center gap-3">
                    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Tara Gibson" className="h-8 w-8 rounded-full" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Tara Gibson</p>
                      <p className="text-xs text-slate-400">Jul 13, 2019</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (with search and profile) */}
            <div className="flex flex-col gap-8">
              {/* Search Bar */}
              <div className="rounded-2xl bg-white p-5 shadow-md">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for articles"
                    className="w-full rounded-lg border-none bg-slate-100 py-3 pl-4 pr-12 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  <button className="absolute inset-y-0 right-0 flex items-center justify-center rounded-r-lg bg-indigo-500 px-4 text-white hover:bg-indigo-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
                  <span className="cursor-pointer hover:text-indigo-500">#Politics</span>
                  <span className="cursor-pointer font-semibold text-slate-800">#Science</span>
                  <span className="cursor-pointer hover:text-indigo-500">#Movies</span>
                  <span className="cursor-pointer hover:text-indigo-500">#Technology</span>
                </div>
              </div>
              
              {/* Journalist Profile */}
              <div className="rounded-2xl bg-white p-6 shadow-md">
                <div className="flex items-center gap-5">
                  <img src="https://randomuser.me/api/portraits/men/86.jpg" alt="Alex Morrison" className="h-24 w-24 rounded-2xl object-cover" />
                  <div className="w-full">
                    <h3 className="text-lg font-bold text-slate-800">Alex Morrison</h3>
                    <p className="text-sm text-slate-400">Senior Journalist</p>
                    <div className="mt-3 flex justify-between text-center">
                      <div>
                        <p className="text-xs text-slate-500">Articles</p>
                        <p className="font-bold text-slate-800">34</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Followers</p>
                        <p className="font-bold text-slate-800">980</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Rating</p>
                        <p className="font-bold text-slate-800">8.9</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex gap-3">
                  <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Chat</button>
                  <button className="w-full rounded-lg bg-indigo-500 py-2 text-sm font-semibold text-white hover:bg-indigo-600">Follow</button>
                </div>
              </div>
            </div>

          </div>
        </div>
        
        {/* Sidebar (1/5 width on medium screens) */}
        <div className="flex flex-col gap-8 md:col-span-1">

       <div className="space-y-2 rounded-2xl bg-white p-4 shadow-md">
            <a href="#" className="flex items-center gap-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              <span className="text-sm font-medium">Global</span>
            </a>
            <a href="#" className="flex items-center gap-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
              <span className="text-sm font-medium">Business</span>
            </a>
            <a href="#" className="flex items-center gap-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>
              <span className="text-sm font-medium">Entertainment</span>
            </a>
            <a href="#" className="flex items-center gap-3 rounded-lg bg-indigo-100 p-2 text-indigo-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M6.26 6.26l11.48 11.48M17.74 6.26L6.26 17.74M12 2v20M2 12h20"></path></svg>
              <span className="text-sm font-semibold">Sports</span>
            </a>
            <a href="#" className="flex items-center gap-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              <span className="text-sm font-medium">Health</span>
            </a>
          </div>

          {/* Short Film */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-md">
            <div className="relative">
               <img src="/building.jpg" alt="film" className="h-36 w-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center">
                
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-slate-800">An Inspiring Short Film</h3>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                <span>80,989</span>
              </div>
            </div>
          </div>
          
          {/* Navigation and Tags container */}
          <div className="flex flex-col gap-4">

            {/* Navigation Arrows */}
            <div className="flex gap-2">
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md hover:bg-slate-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-slate-600"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md hover:bg-slate-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-slate-600"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>

            {/* Recommendation Tags */}
            <div className="rounded-2xl bg-white p-4 shadow-md">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-md bg-slate-100 px-3 py-1.5 font-medium text-slate-600">Donald Trump</span>
                <span className="rounded-md bg-slate-100 px-3 py-1.5 font-medium text-slate-600">Politics</span>
                <span className="rounded-md bg-slate-100 px-3 py-1.5 font-medium text-slate-600">USA</span>
                <span className="rounded-md bg-slate-100 px-3 py-1.5 font-medium text-slate-600">2020</span>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </main>
  );
}