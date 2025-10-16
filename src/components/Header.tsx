const Header = () => {
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  });

  return (
    <header className="w-full bg-primary text-primary-foreground px-4 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">ABC Company</h1>
          <p className="text-sm opacity-90 mt-2">{currentDate}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
          <span className="text-primary font-bold text-sm">ABC</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
