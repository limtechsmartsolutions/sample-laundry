"use client";

import Image from "next/image";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export default function AboutTeam() {
  const team: TeamMember[] = [
    {
      name: "Emily Carter",
      role: "Laundry Specialist",
      image: "/team1.png",
    },
    {
      name: "James Mitchel",
      role: "Stain Removal Expert",
      image: "/team2.png",
    },
    {
      name: "Sophie Nguyen",
      role: "Customer Service Champion",
      image: "/team3.png",
    },
    {
      name: "Michael Thompson",
      role: "Delivery Hero",
      image: "/team4.png",
    },
  ];

  return (
    <section className="w-full bg-slate-light py-20 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-16">
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight">
            Meet our team
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
            Our dedicated team of cleaning specialists, fabric technicians, and service heroes are committed to providing you with an outstanding laundry experience.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center hover:-translate-y-1"
            >
              {/* Member Image Wrapper */}
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-6">
                <Image
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                />
              </div>

              {/* Member Name */}
              <h3 className="font-sans font-extrabold text-lg text-navy group-hover:text-primary transition-colors">
                {member.name}
              </h3>

              {/* Member Role */}
              <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1 pb-4">
                {member.role}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
