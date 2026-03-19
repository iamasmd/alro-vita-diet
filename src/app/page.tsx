import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full h-[550px] md:h-[700px]">
        <Image
          src="/images/hero-banner.jpg"
          alt="Cat and dog together"
          fill
          className="object-cover object-bottom"
          priority
        />
        <div className="absolute inset-0 flex items-start justify-center pt-1 md:pt-2">
          <h1 className="text-3xl md:text-5xl font-normal text-white text-center tracking-wider leading-tight">
            CANINE AND FELINE
            <br />
            NUTRITION
          </h1>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-6xl text-teal text-center font-light mb-12">Services</h2>
        <p className="text-2xl font-semibold text-gray-800 mb-10 tracking-wider md:w-1/3 text-center">WHAT WE DO:</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Online Nutrition */}
          <div className="text-center">
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-6">
              <Image
                src="/images/online-nutrition.jpg"
                alt="Online Nutrition"
                width={160}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-lg font-semibold text-teal italic mb-3">Online Nutrition</h3>
            <p className="text-sm text-gray-600 mb-4">
              Tailored diets for your pet health and your needs
            </p>
            <ul className="text-sm text-gray-700 text-left max-w-xs mx-auto space-y-1 mb-4">
              <li>&bull; Homemade diets (cooked and raw)</li>
              <li>&bull; Commercial diets (kibble/can diet)</li>
              <li>&bull; Mixed diets (homemade and commercial)</li>
            </ul>
            <p className="text-sm text-gray-700 text-left max-w-xs mx-auto mb-1">
              These diets are meant for:
            </p>
            <ul className="text-sm text-gray-700 text-left max-w-xs mx-auto space-y-1 mb-4">
              <li>- Healthy adults dogs/cats</li>
              <li>- Growing puppies/kittens</li>
            </ul>
            <Link href="/services" className="text-base font-semibold underline tracking-wider hover:opacity-80" style={{ color: "var(--color-teal)" }}>
              MORE
            </Link>
          </div>

          {/* Clinical Diets */}
          <div className="text-center">
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-6">
              <Image
                src="/images/clinical-diets.jpg"
                alt="Clinical Diets"
                width={160}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-lg font-semibold text-teal italic mb-3">Clinical Diets</h3>
            <p className="text-sm text-gray-600 mb-4">
              Nutritional management of responsive disorders in dogs and cats:
            </p>
            <p className="text-sm text-gray-700 max-w-xs mx-auto mb-4">
              Obesity, Diabetes, Urolithiasis, Dermatoses, Chronic Kidney Failure,
              Cancer, Hepatic lipidosis, Heart diseases, Gastrointestinal diseases,
              Skeletal disorders
            </p>
            <Link href="/services" className="text-base font-semibold underline tracking-wider hover:opacity-80" style={{ color: "var(--color-teal)" }}>
              MORE
            </Link>
          </div>

          {/* Animal's Health */}
          <div className="text-center">
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-6">
              <Image
                src="/images/animal-health.jpg"
                alt="Animal's Health"
                width={160}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-lg font-semibold text-teal italic mb-3">Animal&apos;s Health</h3>
            <p className="text-sm text-gray-600 mb-4">
              Articles, easy recipes and useful material.
            </p>
            <p className="text-sm text-gray-700 max-w-xs mx-auto mb-4">
              Learn and understand how to improve your dog and cat&apos;s health through nutrition
            </p>
            <Link href="/services" className="text-base font-semibold underline tracking-wider hover:opacity-80" style={{ color: "var(--color-teal)" }}>
              MORE
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-6xl text-teal text-center font-light mb-12">About</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <blockquote className="text-gray-700 italic leading-relaxed mb-6">
              <p className="mb-4">
                I truly believe it is never too late to make a change, to learn and to
                give your pet the best chance they have through nutrition.
              </p>
              <p>
                Food is life, making the right diet choices and learning what is more
                appropriate to be fed to our loved one&apos;s is an amazing journey.
              </p>
            </blockquote>
            <div className="mt-6">
              <p className="text-teal font-semibold">Alice Piras</p>
              <p className="text-sm text-gray-600 italic">Canine and Feline Nutritionist</p>
              <p className="text-sm text-gray-600">Alro Vita Diet</p>
            </div>
            <Link
              href="/about"
              className="more-info-btn inline-block mt-8 px-8 py-3 rounded-full text-sm font-medium transition-colors"
            >
              Learn more about Alro Vita Diet
            </Link>
          </div>
          <div className="flex justify-center">
            <Image
              src="/images/alice-robin.jpg"
              alt="Alice Piras with Robin"
              width={500}
              height={400}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Online Consultation Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center">
            <Image
              src="/images/dog-bowl.png"
              alt="Fresh pet food bowl"
              width={500}
              height={400}
              className="rounded-lg object-cover"
            />
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">Online Consultation</h3>
            <div className="w-full h-[3px] mb-6" style={{ backgroundColor: "var(--color-teal)" }}></div>
            <div className="flex justify-center mb-6">
              <Image
                src="/images/laptop.jpg"
                alt="Online consultation"
                width={300}
                height={200}
                className="object-contain"
              />
            </div>
            <Link
              href="/contact"
              className="more-info-btn inline-block px-10 py-3 rounded-full text-lg font-medium transition-colors"
            >
              More info
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactForm />
    </>
  );
}
