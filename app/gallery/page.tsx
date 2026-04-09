import GalleryGrid from '../../components/GalleryGrid';

export default function GalleryPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[url('https://picsum.photos/1600/900?wood+interior')] bg-cover bg-center py-24 text-sand">
        <div className="absolute inset-0 bg-wood/85" />
        <div className="container relative text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber">Our Portfolio</p>
          <h1 className="text-4xl font-semibold md:text-5xl">Our Work</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#f6e5d3] md:text-lg">
            A curated visual selection of completed woodworking projects, from furniture and doors to cabinetry and interiors.
          </p>
        </div>
      </section>
      <GalleryGrid />
    </div>
  );
}
