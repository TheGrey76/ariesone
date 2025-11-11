const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <img 
            src="/lovable-uploads/82f1920b-dea8-4596-900b-66cbcbe922d8.png" 
            alt="AIRES Data Driven Decision" 
            className="h-40 md:h-48 lg:h-56 w-auto"
          />
        </div>

        {/* Message */}
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-semibold text-foreground">
            Il progetto AIRES è confluito in Aries76
          </h1>
          
          <p className="text-lg text-muted-foreground">
            Per qualsiasi ulteriore informazione, non esitare a contattarci.
          </p>
        </div>

        {/* Contact Email */}
        <div className="pt-4">
          <a 
            href="mailto:quinley.martini@aries76.com"
            className="inline-block text-lg font-medium text-primary hover:underline transition-all"
          >
            quinley.martini@aries76.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default Index;
