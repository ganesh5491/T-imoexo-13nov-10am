import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import Video from "../assets/video.mp4";
import VideoThumbnail from "../assets/thumnail.png"; // Import your thumbnail image

const VideoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          })
          .catch((error) => {
            console.error("Playback failed:", error);
            // Fallback: enable native controls
            if (videoRef.current) {
              videoRef.current.controls = true;
            }
          });
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleVideoClick = () => {
    if (isPlaying) {
      handlePlay();
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[hsl(var(--brand-blue))]/5 to-[hsl(var(--brand-green))]/5">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-green))] bg-clip-text text-transparent">
            See T-imoexo In Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover how we simplify international trade for manufacturers, buyers, and sellers across the globe
          </p>
        </div>

        {/* Video Container */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[hsl(var(--brand-blue))]/10 to-[hsl(var(--brand-green))]/10 aspect-video max-w-2xl mx-auto my-8">
          <video
            ref={videoRef}
            src={Video}
            className="h-50vh object-cover cursor-pointer"
            playsInline
            loop
            preload="metadata"
            onClick={handleVideoClick}
            poster={VideoThumbnail}
          />

          {/* Play Button Overlay */}
          {!isPlaying && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8 bg-black/40 transition-opacity duration-700">
              {/* Play Button with Bouncing Animation */}
              <button
                onClick={handlePlay}
                className="w-13 h-13 rounded-full bg-gradient-to-r from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-green))] flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300 animate-bounce"
                style={{ 
                  animationDuration: '2s',
                  animationIterationCount: 'infinite'
                }}
              >
                <Play className="text-white ml-1" size={25} fill="white" />
              </button>

              <div className="text-center text-white">
                <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  Company Overview Video
                </h2>
                <p className="text-sm bold sm:text-base bg-gradient-to-r from-gray-200 to-gray-300 bg-clip-text text-transparent">
                  Watch how T-imoexo connects businesses worldwide
                </p>
              </div>

              {/* Decorative blur circles */}
              <div className="absolute top-10 left-10 w-20 h-20 bg-[hsl(var(--brand-blue))]/10 rounded-full blur-xl" />
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-[hsl(var(--brand-green))]/10 rounded-full blur-xl" />
            </div>
          )}

          {/* Pause Button Overlay when playing */}
          {isPlaying && (
            <button
              onClick={handlePlay}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors z-10"
            >
              <Pause size={20} />
            </button>
          )}

          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(46, 62, 143, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(46, 62, 143, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: "30px 30px",
            }}
          />
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[hsl(var(--brand-blue))]/20 hover:border-[hsl(var(--brand-blue))] transition-colors">
            <div className="text-4xl mb-3">🏭</div>
            <h3 className="text-xl font-bold text-[hsl(var(--brand-blue))] mb-2">
              For Manufacturers
            </h3>
            <p className="text-muted-foreground">
              Access global markets with our efficient export processes and worldwide network
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[hsl(var(--brand-blue))]/20 hover:border-[hsl(var(--brand-green))] transition-colors">
            <div className="text-4xl mb-3">🌍</div>
            <h3 className="text-xl font-bold text-[hsl(var(--brand-green))] mb-2">
              For International Buyers
            </h3>
            <p className="text-muted-foreground">
              Source quality products from India with complete transparency and support
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[hsl(var(--brand-blue))]/20 hover:border-[hsl(var(--brand-blue))] transition-colors">
            <div className="text-4xl mb-3">📈</div>
            <h3 className="text-xl font-bold text-[hsl(var(--brand-blue))] mb-2">
              For International Sellers
            </h3>
            <p className="text-muted-foreground">
              Establish your products in the thriving Indian market with our expertise
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;