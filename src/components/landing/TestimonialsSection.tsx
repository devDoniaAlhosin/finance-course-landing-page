import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, Play, Volume2, VolumeX, Maximize2 } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Operations Director",
    quote: "Finally, a finance program that speaks my language. I now understand what my CFO has been trying to tell me for years.",
    rating: 5,
  },
  {
    name: "Sara Mohamed",
    role: "Startup Founder",
    quote: "The pricing module alone was worth the entire investment. I increased my margins by 15% in the first month.",
    rating: 5,
  },
  {
    name: "Khaled Ibrahim",
    role: "Regional Manager",
    quote: "I used to dread budget meetings. Now I lead them with confidence. This program changed my career trajectory.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Hear From Professionals Who{" "}
            <span className="glow-underline">Applied What They Learned</span>
          </h2>
          <motion.div 
            className="flex items-center justify-center gap-1 mt-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, rotate: -180 }}
                whileInView={{ opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <Star className="w-6 h-6 text-accent fill-accent" />
              </motion.div>
            ))}
            <span className="ml-2 text-lg font-semibold text-foreground">
              5.0 Average Rating
            </span>
          </motion.div>
        </motion.div>

        {/* Quote Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, boxShadow: "0 20px 40px -15px hsl(274, 65%, 26%, 0.15)" }}
              className="p-6 bg-card rounded-2xl shadow-card border border-border"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[1, 2, 3].map((num, index) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative aspect-[9/16] rounded-2xl overflow-hidden shadow-card bg-muted group cursor-pointer"
              onClick={() => setActiveVideo(activeVideo === num ? null : num)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent z-10" />
              
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <motion.div 
                  className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                </motion.div>
              </div>

              {/* Video Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted(!isMuted);
                  }}
                  className="w-10 h-10 rounded-full bg-background/80 flex items-center justify-center"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-foreground" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-foreground" />
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-background/80 flex items-center justify-center"
                >
                  <Maximize2 className="w-5 h-5 text-foreground" />
                </motion.button>
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-10 opacity-0 group-hover:opacity-0 transition-opacity">
                <p className="text-sm text-primary-foreground font-medium">Video Testimonial {num}</p>
              </div>

              {/* Placeholder background */}
              <div className="absolute inset-0 bg-gradient-primary opacity-30" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
