import Header from "@/components/Header";
import NavBar from "@/components/NavBar";

const Insights = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      
      <div className="p-4">
        <h2 className="text-2xl font-bold text-foreground mb-6">Insights</h2>
        <div className="bg-white rounded-lg p-8 text-center">
          <p className="text-muted-foreground">Analytics and insights coming soon...</p>
        </div>
      </div>

      <NavBar />
    </div>
  );
};

export default Insights;
