import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

type Book = {
  id: string;
  title: string;
  author: string;
  pages: number;
  status: 'Completed' | 'Reading';
  year: number;
  coverImage: string;
  takeaway: string;
  spineColor: string;
};

// Reading order runs clockwise from the front of the fan.
const books: Book[] = [
  {
    id: 'alchemist', title: 'The Alchemist', author: 'Paulo Coelho',
    pages: 176, status: 'Completed', year: 1995,
    coverImage: 'assets/books/alchemist.svg', spineColor: '#ae3022',
    takeaway: 'A shepherd named Santiago trades his flock for a chance to follow a recurring dream all the way to the Egyptian pyramids.',
  },
  {
    id: 'metamorphosis', title: 'The Metamorphosis', author: 'Franz Kafka',
    pages: 224, status: 'Completed', year: 1972,
    coverImage: 'assets/books/metamorphosis.svg', spineColor: '#765035',
    takeaway: 'Gregor Samsa wakes up transformed into a giant insect. One of his first worries is how he’ll get to work on time.',
  },
  {
    id: 'strong', title: '13 Things Mentally Strong People Don’t Do', author: 'Amy Morin',
    pages: 288, status: 'Completed', year: 2017,
    coverImage: 'assets/books/strong.svg', spineColor: '#905519',
    takeaway: 'Morin explores habits that can make setbacks harder to handle, including dwelling on the past and trying to please everyone.',
  },
  {
    id: 'potter', title: 'Harry Potter and the Philosopher’s Stone', author: 'J. K. Rowling',
    pages: 352, status: 'Completed', year: 2014,
    coverImage: 'assets/books/potter.svg', spineColor: '#193e30',
    takeaway: 'A letter from Hogwarts introduces Harry to a world of magic, his first real friends and a mystery hidden inside his new school.',
  },
  {
    id: 'discomfort', title: 'The Discomfort Zone', author: 'Farrah Storr',
    pages: 240, status: 'Completed', year: 2021,
    coverImage: 'assets/books/discomfort.svg', spineColor: '#735143',
    takeaway: 'Storr breaks the idea of facing fear into small, everyday acts, like asking for honest feedback when you know it might sting.',
  },
  {
    id: 'monk', title: 'The Monk Who Sold His Ferrari', author: 'Robin Sharma',
    pages: 224, status: 'Completed', year: 1999,
    coverImage: 'assets/books/monk.svg', spineColor: '#a34b1f',
    takeaway: 'A lawyer returns from the Himalayas and tells an old colleague why he walked away from the life he spent years building.',
  },
  {
    id: 'almanack', title: 'The Almanack of Naval Ravikant', author: 'Eric Jorgenson',
    pages: 242, status: 'Completed', year: 2020,
    coverImage: 'assets/books/almanack.svg', spineColor: '#384936',
    takeaway: 'Jorgenson gathers Naval Ravikant’s reflections on wealth and happiness, from choosing who to work with to deciding how to spend a free afternoon.',
  },
];

const count = books.length;
const completed = books.filter(book => book.status === 'Completed').length;
const middle = Math.floor(count / 2);
const wrap = (i: number) => (i + count) % count;
const digits = (n: number) => String(n).padStart(2, '0');
const spring = { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 } as const;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const views = ['Spines', 'Covers'] as const;
type View = typeof views[number];

function BookLabel({ index }: { index: number }) {
  const book = books[index];
  return (
    <div className="book-label-slot bs:flex bs:items-end bs:justify-center" role="status" aria-atomic="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={book.id} className="book-label"
          initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>
          <div className="bs:flex bs:items-center">
            <strong>{digits(index + 1)} / {digits(count)} — {book.title}</strong>
            <span className="book-badge bs:inline-flex bs:items-center bs:rounded-full">
              {book.status === 'Completed' && (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m2 8 4 4 8-9" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              )}
              {book.status}
            </span>
          </div>
          <span className="book-byline">{book.author} &nbsp;·&nbsp; {book.pages} pages</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Bookshelf() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [view, setView] = useState<View>('Covers');
  const [flipped, setFlipped] = useState(false);
  const [instant, setInstant] = useState(reduced.matches);
  const [{ width, height }, setSize] = useState({ width: 0, height: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const covers = view === 'Covers';
  const cardWidth = height * 2 / 3;
  const spineWidth = Math.min(58, Math.floor(width / count) - 1);
  // Reserve space for both tilted outer corners, including on narrow phones.
  const step = covers ? Math.min(96, (width - cardWidth * 1.04) / (count - 1)) : spineWidth + 1;

  function select(index: number) {
    setFlipped(false);
    setActiveIndex(wrap(index));
  }

  function move(direction: number) {
    setFlipped(false);
    setActiveIndex(index => wrap(index + direction));
  }

  useLayoutEffect(() => {
    const el = stage.current!;
    const measure = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    const motionPreference = () => setInstant(reduced.matches);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    reduced.addEventListener('change', motionPreference);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', motionPreference);
    };
  }, []);

  useEffect(() => {
    const el = stage.current!;
    let distance = 0;
    let last = 0;
    let stepped = false;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || (!event.shiftKey && Math.abs(event.deltaY) >= Math.abs(event.deltaX))) return;
      event.preventDefault();
      // Ignore the momentum tail of a trackpad flick. Leave vertical page scrolling alone.
      const delta = event.deltaX || event.deltaY;
      if (event.timeStamp - last > 155 || delta * distance < 0) {
        distance = 0;
        stepped = false;
      }
      last = event.timeStamp;
      distance += delta * (event.deltaMode === 0 ? 1 : 24);
      if (!stepped && Math.abs(distance) >= 24) {
        move(Math.sign(distance));
        stepped = true;
      }
    }
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = wrap(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
    select(next);
    const target = event.target as HTMLElement;
    if (target.matches('[data-book]')) {
      stage.current!.querySelector<HTMLButtonElement>(`[data-book="${next}"]`)?.focus({ preventScroll: true });
    }
  }

  return (
    <MotionConfig transition={instant ? { duration: 0 } : spring}>
      <div onKeyDown={navigate}>
        <div className="book-controls bs:flex bs:flex-wrap bs:items-center bs:justify-center">
          <div className="book-toggle bs:flex bs:rounded-full" role="group" aria-label="Bookshelf view">
            {views.map(option => (
              <button key={option} type="button" className="bs:relative bs:rounded-full"
                aria-pressed={option === view} aria-controls="books"
                onClick={() => { setView(option); setFlipped(false); }}>
                {option === view && <motion.span layoutId={instant ? undefined : 'view-pill'}
                  className="book-pill bs:absolute bs:inset-0 bs:rounded-full" />}
                <span className="bs:relative">{option}</span>
              </button>
            ))}
          </div>
          <span className="book-count">{count} Books <span>·</span> {completed} Completed</span>
        </div>
        <BookLabel index={activeIndex} />
        <div className="book-stage bs:mx-auto bs:grid bs:items-center">
          <button type="button" aria-label="Previous book" className="book-arrow" onClick={() => move(-1)}>
            <svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="m14 4-8 8 8 8" /></svg>
          </button>
          <div ref={stage} id="books" role="group" aria-label={`Bookshelf, ${view.toLowerCase()}`}
            className="bs:relative bs:isolate bs:select-none">
            <motion.div className="book-rail bs:relative bs:flex bs:items-center bs:justify-center"
              drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={instant ? 0 : .27}
              dragTransition={{ bounceStiffness: 260, bounceDamping: 26 }}
              onPointerDownCapture={() => { dragging.current = false; }}
              onDragStart={() => { dragging.current = true; }}
              onDragEnd={(_, { offset, velocity }) => {
                if (Math.abs(offset.x) > 32 || Math.abs(velocity.x) > 260) move(offset.x < 0 ? 1 : -1);
              }}
              onClickCapture={event => {
                if (dragging.current && event.detail) event.stopPropagation();
              }}>
              {width > 0 && books.map((book, i) => {
                // Wrap only the outermost book so the active one always has three neighbours on either side.
                const offset = wrap(i - activeIndex + middle) - middle;
                const distance = Math.abs(offset);
                const active = offset === 0;
                const back = active && flipped;
                const x = offset * step;
                const size = covers || active ? height : height - 8 - (i % 4) * 5;
                const y = (height - size) / 2 - (active ? 8 : 0);
                return (
                  <motion.button key={book.id} type="button" data-book={i}
                    className="book-volume bs:absolute"
                    initial={false}
                    style={{ zIndex: 20 - distance }}
                    animate={{
                      x, y, width: covers ? cardWidth : spineWidth, height: size,
                      rotate: covers ? offset * 2.5 : 0,
                      scale: !covers ? 1 : active ? 1.05 : Math.max(.84, 1 - distance * .06),
                    }}
                    whileHover={active || instant ? undefined : { x: x + (covers ? Math.sign(offset) * 5 : 0), y: y - 12 }}
                    tabIndex={active ? 0 : -1} aria-pressed={active}
                    aria-expanded={active && covers ? back : undefined}
                    onClick={() => active && covers ? setFlipped(!flipped) : select(i)}>
                    {active && covers && <span className="bs:sr-only">{back ? 'Show cover of ' : 'Read note on '}</span>}
                    <motion.span className="book-jacket bs:absolute bs:inset-0"
                      initial={false} animate={{ rotateY: back ? 180 : 0 }}>
                      <motion.img src={book.coverImage} alt={covers ? book.title : ''} draggable={false} loading="lazy"
                        className="book-front bs:absolute bs:inset-0 bs:size-full"
                        initial={false} animate={{ opacity: covers ? 1 : 0 }} />
                      <motion.span aria-hidden={covers} className="book-spine bs:absolute bs:inset-0 bs:grid bs:place-items-center"
                        style={{ backgroundColor: book.spineColor }}
                        initial={false} animate={{ opacity: covers ? 0 : 1 }}>
                        <span>{book.title}</span>
                      </motion.span>
                      <span className="book-note bs:absolute bs:inset-0 bs:grid bs:place-content-center" aria-hidden={!back}>
                        {book.takeaway}
                        <span>{book.author} · {book.year}</span>
                      </span>
                    </motion.span>
                  </motion.button>
                );
              })}
            </motion.div>
            <motion.div className="book-baseline bs:absolute bs:inset-x-0 bs:bottom-0" initial={false}
              animate={{ scaleX: covers ? 0 : 1, opacity: covers ? 0 : 1 }} />
          </div>
          <button type="button" aria-label="Next book" className="book-arrow" onClick={() => move(1)}>
            <svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="m6 4 8 8-8 8" /></svg>
          </button>
        </div>
        <div className="book-pages bs:flex bs:justify-center" role="group" aria-label="Choose a book">
          {books.map((book, i) => (
            <button key={book.id} type="button" aria-label={`Book ${i + 1}: ${book.title}`}
              aria-pressed={i === activeIndex} onClick={() => select(i)}>
              <motion.span initial={false} animate={{ scale: i === activeIndex ? 1.2 : 1 }} />
            </button>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}

createRoot(document.getElementById('book-deck')!).render(<Bookshelf />);
