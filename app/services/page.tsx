'use client';

import { FaCouch, FaDoorClosed, FaWarehouse, FaTree, FaHome, FaWrench } from 'react-icons/fa';
import ServiceCard from '../../components/ServiceCard';

const services = [
  {
    icon: FaCouch,
    title: 'Custom Furniture',
    description: 'Design and build sofas, beds, wardrobes, tables, chairs, and storage furniture tailored to your home.'
  },
  {
    icon: FaDoorClosed,
    title: 'Doors & Windows',
    description: 'Create beautiful wooden doors, window frames, sliding panels, and custom entry systems with precision.'
  },
  {
    icon: FaWarehouse,
    title: 'Modular Kitchen',
    description: 'Complete kitchen installations with bespoke cabinets, countertops, storage, and finishes.'
  },
  {
    icon: FaTree,
    title: 'Interior Woodwork',
    description: 'Custom paneling, false ceilings, wall decor, shelving, and architectural wood accents.'
  },
  {
    icon: FaHome,
    title: 'Wooden Flooring',
    description: 'Install hardwood and engineered wood floors with durable finishes and elegant patterns.'
  },
  {
    icon: FaWrench,
    title: 'Repairs & Restoration',
    description: 'Restoration of old furniture, repairing joinery, finishes, and preserving valued pieces.'
  }
];

export default function ServicesPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[url('https://picsum.photos/1600/900?interior+wood')] bg-cover bg-center py-24 text-sand">
        <div className="absolute inset-0 bg-wood/85" />
        <div className="container relative text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber">Our Services</p>
          <h1 className="text-4xl font-semibold md:text-5xl">Services</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#f6e5d3] md:text-lg">
            We offer a complete suite of carpentry services to bring your custom woodwork ideas to life with quality and care.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} icon={service.icon} title={service.title} description={service.description} />
          ))}
        </div>
      </section>
    </div>
  );
}
