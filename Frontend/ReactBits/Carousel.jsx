import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import StoreCard from '../src/component/StoreCard';
import axios from 'axios';
import './Carousel.css';

const GAP = 24;
const DRAG_BUFFER = 50;
const VELOCITY_THRESHOLD = 500;
const SPRING_OPTIONS = { type: 'spring', stiffness: 300, damping: 30 };

const getVisibleCards = () => {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

export default function Carousel({
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = false,
}) {
  const [book, setBook] = useState([]);
  const [position, setPosition] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemWidth, setItemWidth] = useState(0);
  const [visibleCards, setVisibleCards] = useState(getVisibleCards());
  const containerRef = useRef(null);

  useEffect(() => {
    axios.get('http://localhost:6969/book')
      .then(res => setBook(res.data.filter(d => d.category === 'Free')))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const visible = getVisibleCards();
        setVisibleCards(visible);
        const containerWidth = containerRef.current.offsetWidth;
        setItemWidth((containerWidth - GAP * (visible - 1)) / visible);
      }
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener('resize', updateWidth);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, [book]);

  const trackItemOffset = itemWidth + GAP;
  const maxPosition = Math.max(0, book.length - visibleCards);

  // reset position when screen resizes and maxPosition changes
  useEffect(() => {
    setPosition(prev => Math.min(prev, maxPosition));
  }, [maxPosition]);

  useEffect(() => {
    if (!autoplay || book.length === 0) return;
    if (pauseOnHover && isHovered) return;
    const timer = setInterval(() => {
      setPosition(prev => {
        if (loop) return prev >= maxPosition ? 0 : prev + 1;
        return Math.min(prev + 1, maxPosition);
      });
    }, autoplayDelay);
    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, isHovered, pauseOnHover, book.length, loop, maxPosition]);

  useEffect(() => {
    if (!pauseOnHover || !containerRef.current) return;
    const el = containerRef.current;
    const enter = () => setIsHovered(true);
    const leave = () => setIsHovered(false);
    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    return () => {
      el.removeEventListener('mouseenter', enter);
      el.removeEventListener('mouseleave', leave);
    };
  }, [pauseOnHover]);

  const handleDragEnd = (_, info) => {
    const { offset, velocity } = info;
    const direction =
      offset.x < -DRAG_BUFFER || velocity.x < -VELOCITY_THRESHOLD ? 1
      : offset.x > DRAG_BUFFER || velocity.x > VELOCITY_THRESHOLD ? -1
      : 0;
    if (direction === 0) return;
    setPosition(prev => Math.max(0, Math.min(prev + direction, maxPosition)));
  };

  if (book.length === 0) return <p className="text-center py-10">Loading books...</p>;

  return (
    <div ref={containerRef} className="w-full overflow-hidden py-6">
      <motion.div
        className="flex"
        drag="x"
        dragConstraints={{ left: -(trackItemOffset * maxPosition), right: 0 }}
        dragElastic={0.1}
        style={{ gap: `${GAP}px` }}
        animate={{ x: -(position * trackItemOffset) }}
        transition={SPRING_OPTIONS}
        onDragEnd={handleDragEnd}
      >
        {book.map((item, index) => (
          <div
            key={item._id ?? index}
            style={{ minWidth: itemWidth, maxWidth: itemWidth }}
            className=""
          >
            <StoreCard data={item} />
          </div>
        ))}
      </motion.div>

      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: maxPosition + 1 }).map((_, index) => (
          <motion.div
            key={index}
            className={`h-2 w-2 rounded-full cursor-pointer ${position === index ? 'bg-green-600' : 'bg-gray-400'}`}
            animate={{ scale: position === index ? 1.3 : 1 }}
            onClick={() => setPosition(index)}
            transition={{ duration: 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}
