import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Position {
  x: number;
  y: number;
}

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState<Position>({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize No button position to center-right
  useEffect(() => {
    if (containerRef.current && noButtonRef.current) {
      const container = containerRef.current.getBoundingClientRect();
      const button = noButtonRef.current.getBoundingClientRect();
      setNoButtonPosition({
        x: container.width / 2 + 80,
        y: container.height / 2 - button.height / 2
      });
    }
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries (keep button fully visible)
    const maxX = container.width - button.width - 20;
    const maxY = container.height - button.height - 20;
    const minX = 20;
    const minY = 20;

    // Generate random position
    let newX = Math.random() * (maxX - minX) + minX;
    let newY = Math.random() * (maxY - minY) + minY;

    // Ensure the No button doesn't overlap with Yes button area
    // Yes button is roughly centered-left, so avoid that region
    const yesButtonZone = {
      x: container.width / 2 - 200,
      y: container.height / 2 - 100,
      width: 150,
      height: 100
    };

    // If new position overlaps with Yes button, shift it away
    if (
      newX < yesButtonZone.x + yesButtonZone.width &&
      newX + button.width > yesButtonZone.x &&
      newY < yesButtonZone.y + yesButtonZone.height &&
      newY + button.height > yesButtonZone.y
    ) {
      // Move to opposite side
      newX = newX < container.width / 2 ? maxX - 50 : minX + 50;
    }

    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleNoHover = () => {
    moveNoButton();
  };

  const handleNoPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-4">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
          <div className="space-y-4">
            <div className="flex justify-center gap-2">
              <Heart className="w-12 h-12 text-romantic-deep fill-romantic-deep animate-pulse" />
              <Heart className="w-12 h-12 text-romantic-deep fill-romantic-deep animate-pulse delay-100" />
              <Heart className="w-12 h-12 text-romantic-deep fill-romantic-deep animate-pulse delay-200" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-romantic-deep tracking-tight">
              Yay! 💕
            </h1>
            <p className="text-2xl md:text-3xl text-romantic-dark font-medium">
              I knew you'd say yes!
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border-4 border-romantic-deep/20">
            <img
              src="/assets/generated/valentine-good-choice-meme.dim_1200x800.png"
              alt="Good choice meme"
              className="w-full h-auto"
            />
          </div>

          <p className="text-lg text-romantic-dark/80 italic">
            Can't wait to celebrate with you! ❤️
          </p>
        </div>

        <footer className="fixed bottom-4 left-0 right-0 text-center text-sm text-romantic-dark/60">
          <p>
            © {new Date().getFullYear()} · Built with{' '}
            <Heart className="inline w-4 h-4 text-romantic-deep fill-romantic-deep" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-romantic-deep hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-4 overflow-hidden">
      <div className="max-w-3xl w-full text-center space-y-12 animate-in fade-in duration-500">
        <div className="space-y-6">
          <div className="flex justify-center gap-3 animate-bounce">
            <Heart className="w-16 h-16 text-romantic-deep fill-romantic-deep" />
            <Heart className="w-20 h-20 text-romantic-deep fill-romantic-deep" />
            <Heart className="w-16 h-16 text-romantic-deep fill-romantic-deep" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-romantic-deep tracking-tight leading-tight">
            Will you be my Valentine?
          </h1>

          <p className="text-xl md:text-2xl text-romantic-dark/80 font-medium">
            I promise to make it special! 💝
          </p>
        </div>

        <div ref={containerRef} className="relative h-64 md:h-80">
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              onClick={handleYesClick}
              size="lg"
              className="text-2xl md:text-3xl px-12 md:px-16 py-8 md:py-10 rounded-full bg-romantic-deep hover:bg-romantic-dark text-white shadow-2xl hover:shadow-romantic-deep/50 hover:scale-110 transition-all duration-300 font-bold border-4 border-white/50"
            >
              Yes! 💕
            </Button>
          </div>

          <Button
            ref={noButtonRef}
            onPointerEnter={handleNoHover}
            onPointerDown={handleNoPointerDown}
            size="lg"
            variant="outline"
            className="absolute text-xl md:text-2xl px-8 md:px-12 py-6 md:py-8 rounded-full bg-white/80 hover:bg-white border-2 border-romantic-dark/30 text-romantic-dark shadow-lg transition-all duration-200 font-semibold"
            style={{
              left: `${noButtonPosition.x}px`,
              top: `${noButtonPosition.y}px`,
              transition: 'left 0.3s ease-out, top 0.3s ease-out'
            }}
          >
            No
          </Button>
        </div>

        <p className="text-sm md:text-base text-romantic-dark/60 italic">
          (Hint: There's only one right answer! 😉)
        </p>
      </div>

      <footer className="fixed bottom-4 left-0 right-0 text-center text-sm text-romantic-dark/60">
        <p>
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-4 h-4 text-romantic-deep fill-romantic-deep" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-deep hover:underline font-medium"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
