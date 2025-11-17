const AiresLanding = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-3xl w-full text-center space-y-10">
        {/* Logo */}
        <div className="flex justify-center">
          <img 
            src="/lovable-uploads/82f1920b-dea8-4596-900b-66cbcbe922d8.png" 
            alt="AIRES Data Driven Decision" 
            className="h-48 md:h-56 lg:h-64 w-auto"
          />
        </div>

        {/* Message */}
        <div className="space-y-6">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-heading font-medium leading-relaxed tracking-tight bg-gradient-to-r from-aires-blue via-aires-teal to-aires-green bg-clip-text text-transparent">
            AIRES DATA DRIVEN DECISIONS has been fully merged into{" "}
            <a 
              href="https://www.aries76.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-aires-blue via-aires-teal to-aires-green bg-clip-text text-transparent hover:opacity-80 transition-all inline-block font-semibold underline decoration-aires-blue"
            >
              Aries76 Ltd
            </a>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default AiresLanding;
