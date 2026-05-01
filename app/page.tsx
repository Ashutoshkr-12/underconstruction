export default function UnderConstruction() {
  return (
    <main className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6 text-zinc-900">
      <div className="max-w-md text-center space-y-6">
        
        {/* Icon / Graphic */}
        <div className="flex justify-center mb-8">
          <div className="h-20 w-20 bg-zinc-200 rounded-2xl flex items-center justify-center shadow-sm border border-zinc-300">
            <span className="text-4xl">🚧</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
          Under Construction
        </h1>

        {/* Description */}
        <p className="text-lg text-zinc-600 leading-relaxed">
          We are currently working hard to bring you a great experience. We're putting the final touches on our new site, so please check back soon!
        </p>
        
      </div>
    </main>
  );
}