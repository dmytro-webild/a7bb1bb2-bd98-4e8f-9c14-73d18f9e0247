import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import LaptopScroll from "@/components/showcase/LaptopScroll";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesStackingTilesMakro from "@/components/sections/features/FeaturesStackingTilesMakro";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill
        label="AllSync Cleaning"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Cleaning Operations Platform"
          title="Software built to scale commercial cleaning operations"
          description="AllSync Cleaning helps cleaning companies automate schedules, manage supplies, and coordinate field teams from one quiet, fast platform."
          primaryButton={{
            text: "Start free trial",
            href: "#statement-dark-panel-board-1"
          }}
          secondaryButton={{
            text: "Explore platform",
            href: "#laptop-demo"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg?_wi=1"
          imageAlt="accounting sales statistics on computer display"
          kpis={[
            { label: "Scheduling efficiency", value: "+50%", delta: "Faster" },
            { label: "On-time completion", value: "99.4%", delta: "Live", trend: [65, 75, 80, 88, 94, 99] },
            { label: "Active job sites", value: "1,240+", delta: "Managed" }
          ]}
          introDelay={1.2}
        />
      </div>

      <div id="laptop-demo" data-webild-section="LaptopScroll" data-webild-section-id="LaptopScroll-1" data-section="laptop-demo">
        <LaptopScroll
          className="bg-transparent"
          tag="Interactive Platform Demo"
          title="See AllSync Cleaning in action across your entire fleet"
          description="Scroll to open the interactive 3D dashboard and explore live shift dispatches, inventory tracking, and site management in real time."
          primaryButton={{
            text: "Start free trial",
            href: "#statement-dark-panel-board-1"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg?_wi=2"
          imageAlt="accounting sales statistics on computer display"
          introDelay={0.2}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="AllSync Cleaning eliminates spreadsheets and manual dispatching, giving cleaning managers total control over daily crew shifts and job completion."
          items={[
            {
              icon: "calendar-check",
              title: "Instant scheduling",
              description: "Assign recurring shifts and dispatch team updates in seconds without phone calls."
            },
            {
              icon: "check-circle",
              title: "Zero missed shifts",
              description: "Automated crew reminders and task checklists ensure every job site is completed."
            },
            {
              icon: "gauge",
              title: "Centralized control",
              description: "Monitor job status and maintain service quality across every location effortlessly."
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="FeaturesStackingTilesMakro" data-webild-section-id="FeaturesStackingTilesMakro-1" data-section="product" data-tone="card">
        <FeaturesStackingTilesMakro
          items={[
            {
              tag: "Smart Dispatch",
              icon: "map-pin",
              title: "Smart visual route scheduling",
              description: "Assign recurring visits and daily routes with visual drag-and-drop tools for field crews.",
              note: "Reduces daily planning time by 40%",
              imageSrc: "https://img.b2bpic.net/free-photo/manager-studying-supply-chain-contracts-provide-cargo-shipment-time_482257-91954.jpg",
              imageAlt: "Manager studying supply chain contracts to provide cargo shipment in time"
            },
            {
              tag: "Live Overview",
              icon: "layout-dashboard",
              title: "Team dispatch and job status",
              description: "See field activity, shift check-ins, and job completions on one clear operational screen.",
              note: "Zero missed shifts across operations",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-stands-reviews-documents_482257-120351.jpg",
              imageAlt: "Woman stands and reviews documents"
            },
            {
              tag: "Inventory Control",
              icon: "package-check",
              title: "Chemical and equipment stock",
              description: "Track chemical and equipment stock across warehouse storage and team vehicles.",
              note: "Cut stock waste by 25% quickly",
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-with-book_23-2147678939.jpg",
              imageAlt: "Young man with book"
            },
            {
              tag: "Quality Assurance",
              icon: "check-circle-2",
              title: "Digital inspection checklists",
              description: "Standardize client site checklists and verify photo completions on every service visit.",
              note: "Achieve 95% client satisfaction rate",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-sitting-floor-with-tablet_23-2149105776.jpg",
              imageAlt: "Medium shot man sitting on floor with tablet"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Platform modules"
          title="Every workflow handled in one place"
          description="Purpose-built tools designed specifically for cleaning companies."
          linkLabel="Request demo"
          ariaLabel="AllSync Cleaning platform modules"
          items={[
            {
              title: "Dispatch Engine",
              tag: "Routing",
              date: "2026",
              description: "Route planning and automated shift distribution.",
              href: "#statement-dark-panel-board-1",
              imageSrc: "https://img.b2bpic.net/free-photo/military-officer-using-tablet-device-deploy-electronic-warfare-tools-disrupt-enemy_482257-134625.jpg",
              imageAlt: "Military officer using tablet device to deploy electronic warfare tools to disrupt enemy"
            },
            {
              title: "Staff Operations",
              tag: "Workforce",
              date: "2026",
              description: "Attendance tracking, task checklists, and shift notes.",
              href: "#statement-dark-panel-board-1",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-businessman-writing-note-using-digital-tablet-office-desk_23-2148052594.jpg",
              imageAlt: "Close-up of businessman writing note using digital tablet on office desk"
            },
            {
              title: "Operations Reporting",
              tag: "Analytics",
              date: "2026",
              description: "Track labor hours, job margins, and completion rates.",
              href: "#statement-dark-panel-board-1",
              imageSrc: "https://img.b2bpic.net/free-photo/forecast-expert-ceo-analyzing-investment-insights-negotiations-details_482257-122706.jpg",
              imageAlt: "Forecast expert CEO analyzing investment insights and negotiations details"
            },
            {
              title: "Client Portal",
              tag: "Access",
              date: "2026",
              description: "Store site details, door codes, and customer requests.",
              href: "#statement-dark-panel-board-1",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-man-holding-tablet-with-mock-up_23-2148308937.jpg",
              imageAlt: "Front view man holding a tablet with mock-up"
            },
            {
              title: "Team Messaging",
              tag: "Communication",
              date: "2026",
              description: "Direct communication between dispatch and site staff.",
              href: "#statement-dark-panel-board-1",
              imageSrc: "https://img.b2bpic.net/free-photo/business-people-using-monitor-financial-presentation-conference-with-coworkers-men-sharing-data-analysis-marketing-strategy-with-group-colleagues-briefing-meeting_482257-37130.jpg",
              imageAlt: "Business people using monitor to do financial presentation at conference with coworkers. Men sharing data analysis and marketing strategy with group of colleagues at briefing meeting."
            },
            {
              title: "Stock Control",
              tag: "Inventory",
              date: "2026",
              description: "Automated warnings when cleaning supplies run low.",
              href: "#statement-dark-panel-board-1",
              imageSrc: "https://img.b2bpic.net/free-photo/young-female-courier-with-pencil-showing-clipboard-high-quality-photo_114579-52802.jpg",
              imageAlt: "Young female courier with pencil showing clipboard. High quality photo"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Operator feedback"
          title="Trusted by growing cleaning operators"
          items={[
            {
              company: "Carter Cleaning",
              quote: "AllSync Cleaning cut our office scheduling time in half during our first month.",
              name: "Tyler Carter",
              role: "Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/successful-senior-businessman-standing-window_1262-3120.jpg",
              stats: [
                {
                  label: "Scheduling time",
                  value: "Cut by 50%"
                },
                {
                  label: "Dispatch efficiency",
                  value: "Up 40%"
                }
              ]
            },
            {
              company: "Apex Cleaners",
              quote: "Simple to set up, easy for staff on site, and rock solid every single day.",
              name: "Kevin Reid",
              role: "Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-with-coffee-cup_23-2149104422.jpg",
              stats: [
                {
                  label: "On-time arrival",
                  value: "95%"
                },
                {
                  label: "Admin effort",
                  value: "Down 25%"
                }
              ]
            },
            {
              company: "Metro Crew Ops",
              quote: "Managing seven mobile crews across the city used to take endless calls. Now it takes ten minutes.",
              name: "Ethan Fletcher",
              role: "Regional Field Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-businessman-with-tablet_23-2147985185.jpg",
              stats: [
                {
                  label: "Daily coordination",
                  value: "10 minutes"
                },
                {
                  label: "Call volume",
                  value: "Reduced 80%"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Common Questions"
          title="Everything you need to"
          highlight="know"
          items={[
            {
              title: "How long does setup take for our cleaning team?",
              description: "Most cleaning teams import site lists and launch scheduling within 48 hours. Our team assists with initial data import and workflow configuration."
            },
            {
              title: "Is training provided for site cleaners and crew?",
              description: "Yes. We provide guided onboarding calls and simple standard crew guides so your entire team gets up to speed without friction."
            },
            {
              title: "How does platform pricing work?",
              description: "Plans start from $49/mo based on active team size and software features needed. You can scale your tier anytime as your operations expand."
            },
            {
              title: "What support is included with AllSync Cleaning?",
              description: "All active accounts include email support at  with direct help during business hours, Monday to Friday."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Still have questions?",
            description: "Hannah Kelly and our team respond within an hour during business hours.",
            cta: {
              text: "Contact support",
              href: "#statement-dark-panel-board-1"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-asian-woman-sitting-with-laptop-headphones-watching-video-does-online-course_1258-189119.jpg",
            imageAlt: "Portrait of young asian woman sitting with laptop and headphones watching video does online course"
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Ready to streamline your cleaning operations?"
          primaryCta={{
            text: "Book a demo",
            href: ""
          }}
          secondaryCta={{
            text: "View platform plans",
            href: "#product"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/afro-american-business-woman-medium-shot_23-2148336866.jpg"
          imageAlt="Afro american business woman medium shot"
        />
      </div>
    </>
  );
}
