import { ArrowUpRight } from "lucide-react";
import { googleProfile } from "./SearchContext";
const testimonials = [
  {
    name: "Christina C.",
    text: "We had an excellent experience with David & David. From start to finish, they truly went above and beyond to make sure everything was done right. The team was professional and paid close attention to every detail. This was our first remodel project and we had heard some nightmare stories so we were pretty nervous going in but our close friends recommended the Ulloas and we are so glad they did. They completed the project on time and stayed within the agreed budget, which is rare and greatly appreciated. Any questions or concerns we had were addressed quickly, and they made the entire process smooth and stress-free. The quality of the work exceeded our expectations, and we couldn’t be happier with the final result. We highly recommend David & David to anyone looking for a trustworthy and skilled remodeling team.",
    project: "Kitchen remodel",
  },
  {
    name: "Susan H.",
    text: "We were beyond pleased with the work David and his team did on remodeling our entire bathroom!! Their skills, work ethic, communication and quality of work were top notch. We felt confident in the work they were doing and they did not disappoint! The overall experience was exceptional! We would highly recommend ULLOA Construction and would not hesitate to use them again for future work to be done at our home.",
    project: "Bathroom Renovation",
  },
  {
    name: "William T.",
    text: "I can't say enough good things about Ulloa Construction. David and his team have done a number of projects at our home over the years, and we have always had an outstanding experience. After buying our home, we were very nervous about finding a contractor that we could trust, and from the first projects, Ulloa Construction was committed to getting every detail right. They have helped us to remodel the kitchen, bathrooms, family room, and flooring throughout the house. Their craftsmanship really stands out, especially in the details of custom woodworking and tile installations that they completed for my home. It is clear that they take great pride in their work and we always feel that the value delivered exceeds our expectations. If you're looking for a contractor who's professional, talented, and trustworthy, I highly recommend Ulloa Construction. We'll definitely be calling them again for future projects.",
    project: "Multiple projects",
  },
  {
    name: "Joanna D.",
    text: "I have used Ulloa Construction many times over the years and have always had excellent results. David and his crew are always professional, trustworthy and dependable. They have done small projects for me such as a toilet leak that required a new toilet and dry wall repair to a whole house remodel that included a kitchen, 3 bathrooms, new floors, paint and much more. All of it was excellent work.",
    project: "Entire Home Remodel",
  },
  {
    name: "Joel A.",
    text: "I couldn't be happier with the work David Ulloa and his crew did on our home. David remodeled our kitchen, master bathroom, walk-in closet, and laundry room. My wife and I were so impressed with the quality of the work that we kept adding more projects along the way. He went on to remodel our bar, paint every room in the house, re-stain our family room cabinets and stairwell banister, and update all of our old incandescent can lights to LED throughout the home. It was a major project that lasted several months, and David exceeded every expectation. From start to finish, David was fair-priced, super clean, and punctual--qualities that are surprisingly hard to find in many contractors today. He always took the time to listen to our concerns, walk us through options, and make sure we felt comfortable with every step of the process. One thing I truly appreciated was that there were no surprise charges. Everything was transparent and exactly as discussed. David's crew is incredibly skilled, efficient, and able to perform most trades in-house, which kept the project moving quickly and smoothly. Their workmanship is excellent, and they were always respectful of our home. Since the major remodel, I've hired David several more times--for a plumbing leak, drywall repairs, and additional painting--and his responsiveness has been just as impressive. He got back to me immediately and had the repairs completed within a few days. If you're looking for a contractor who is honest, reliable, detail-oriented, and delivers high-quality work, I highly recommend David. I will absolutely be using him again for future projects.",
    project: "Bathroom and Kitchen Remodel",
  },
  {
    name: "Allison K.",
    text: "Ulloa Construction has done many projects for us over the past 10 years. David and his team did our full master bathroom and laundry room remodels, and has built beautiful built-ins and custom cabinets and drawers for us (along with many other projects). They always do amazing work, are efficient and keep the project area very clean. Their prices are reasonable and they are great to work with!",
    project: "Bathroom Remodel",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="wrap">
      <div className="caption">
        <h2>Customer reviews</h2>
        <a className="line" href={googleProfile}>
          More reviews on Google <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
        </a>
      </div>
      <div className="reviews">
        {testimonials.map(({ name, text, project }) => {
          const parts = text.split(/(?<=[.!?]) +/);
          const lead = parts.slice(0, 2).join(" ");
          return (
            <figure key={name}>
              <blockquote>
                “{lead}
                {parts.length > 2 ? "…" : ""}”
              </blockquote>
              <figcaption>
                {name} · {project}
              </figcaption>
              {parts.length > 2 && (
                <details>
                  <summary>Read full review</summary>
                  <blockquote>{text}</blockquote>
                </details>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}
