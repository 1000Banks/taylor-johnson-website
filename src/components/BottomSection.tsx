import houseImage from "@/assets/house-image2.jpg";

const BottomSection = () => {
return (
  <section className="bg-blue-dark pt-16 flex flex-col gap-12">
    <div className="flex flex-col lg:flex-row lg:px-16 px-4 lg:space-x-4 lg:items-end items-center">
      <div className="flex flex-col lg:flex-row lg:space-x-9 items-center lg:items-end px-24 lg:px-0">
        <div>
          <img
            src={houseImage}
            alt="Modern house"
            className="object-cover rounded-lg max-w-xs md:max-w-md"
          />
        </div>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold lg:font-extrabold text-white text-center lg:text-left mt-6">
          Trust Your 
          Home To The
          Professionals
        </h2>
      </div>
      <p className="text-gray-300 text-base lg:text-md text-justify lg:text-left mt-6 px-16 lg:px-0">
        Our expert team handles all your
        property maintenance needs with 
        professional care. From routine 
        cleaning to emergency repairs,
        we're here to keep your home perfect.
      </p>
    </div>
    <div className="grid md:grid-cols-3 gap-8 bg-blue-primary p-4 md:p-16">
      <div className="text-center">
        <div className="text-2xl md:text-3xl font-bold text-white mb-2">5,000+</div>
        <div className="text-gray-300 text-sm md:text-base">Happy Customers</div>
      </div>
      <div className="text-center md:border-r border-gray-400 md:pr-8 md:pl-8 md:border-l">
        <div className="text-2xl md:text-3xl font-bold text-white mb-2">250+</div>
        <div className="text-gray-300 text-sm md:text-base">Expert Technicians</div>
      </div>
      <div className="text-center">
        <div className="text-2xl md:text-3xl font-bold text-white mb-2">15,000+</div>
        <div className="text-gray-300 text-sm md:text-base">Jobs Completed</div>
      </div>
    </div>
  </section>
);

};

export default BottomSection;