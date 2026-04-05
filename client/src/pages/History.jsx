import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import SearchBar from "@/components/history/SearchBar";
import FilterBar from "@/components/history/FilterBar";
import HistoryGrid from "@/components/history/HistoryGrid";
import { useFetchImages } from "@/hooks/useFetchImages";

function History() {
  const { refetch } = useFetchImages();

  return (
    <div className="noise-overlay min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <Container>
          <section className="space-y-8">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-card via-card to-primary/5 p-8">
              <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
              <div className="relative">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </div>
                  <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
                    Gallery
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold font-heading">
                  Your <span className="text-gradient">Creations</span>
                </h1>
                <p className="mt-3 text-muted-foreground max-w-xl">
                  Browse through your generated images, search by prompts, filter by date, and manage your creative collection.
                </p>
              </div>
            </div>
            
            <div className="glass-card rounded-2xl p-4 sm:p-6">
              <div className="flex flex-col lg:flex-row gap-4 mb-6">
                <SearchBar />
                <FilterBar />
              </div>
              <HistoryGrid onRetry={refetch} />
            </div>
          </section>
        </Container>
      </main>
    </div>
  );
}

export default History;
