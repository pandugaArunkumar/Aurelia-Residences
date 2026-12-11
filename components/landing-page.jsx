"use client";

import dynamic from "next/dynamic";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Leaf,
  Menu,
  Move3D,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import { apartments, floors } from "@/lib/property";
import { BookingForm } from "@/components/booking-form";
import { FloorPlan } from "@/components/floor-plan";

const BuildingScene = dynamic(
  () => import("@/components/building-scene").then((module) => module.BuildingScene),
  { ssr: false },
);
const ApartmentOverview = dynamic(
  () => import("@/components/apartment-overview").then((module) => module.ApartmentOverview),
  { ssr: false },
);
const RoomTour = dynamic(
  () => import("@/components/room-tour").then((module) => module.RoomTour),
  { ssr: false },
);

const tourRooms = [
  { id: "living-room", label: "Living room" },
  { id: "kitchen", label: "Kitchen & dining" },
  { id: "primary-bedroom", label: "Primary bedroom" },
  { id: "bedroom-2", label: "Bedroom 02" },
  { id: "bedroom-3", label: "Bedroom 03" },
  { id: "study", label: "Study / flexible room" },
  { id: "bathroom", label: "Bathroom" },
  { id: "balcony", label: "Balcony" },
];

const features = [
  { number: "01", title: "A little closer to nature", text: "Three acres of landscaped gardens, shaded walks and a central grove that makes every return feel like an exhale." },
  { number: "02", title: "Space to live your way", text: "Thoughtfully planned homes with generous balconies, natural light and room for the life you are building." },
  { number: "03", title: "The city, within reach", text: "A peaceful address in Baner, with the places you need and the people you love never far away." },
];

export function LandingPage() {
  const [selectedFloor, setSelectedFloor] = useState(8);
  const [selectedApartment, setSelectedApartment] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [tourRoom, setTourRoom] = useState("living-room");
  const [tourMode, setTourMode] = useState("overview");
  const apartment = apartments[selectedApartment];
  const availableTourRooms = tourRooms.filter((room) => (
    apartment.beds > 2 ? room.id !== "study" : room.id !== "bedroom-3"
  ));
  const currentTourRoomIndex = availableTourRooms.findIndex((room) => room.id === tourRoom);
  const currentTourRoom = availableTourRooms[currentTourRoomIndex] ?? availableTourRooms[0];

  function openBooking(event) {
    event?.preventDefault();
    setBookingOpen(true);
  }

  function scrollTo(id) {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Aurelia Residences home">
          <span className="wordmark-mark">A</span>
          <span>AURELIA<span className="wordmark-light"> / RESIDENCES</span></span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={mobileMenuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#residences" onClick={() => setMobileMenuOpen(false)}>Residences</a>
          <a href="#story" onClick={() => setMobileMenuOpen(false)}>Our thinking</a>
          <a href="#amenities" onClick={() => setMobileMenuOpen(false)}>The setting</a>
          <a href="#tour" onClick={() => setMobileMenuOpen(false)}>Virtual tour</a>
          <button className="nav-cta" type="button" onClick={() => openBooking()}>
            Arrange a visit <ArrowUpRight size={15} />
          </button>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> A NEW ADDRESS IN BANER, PUNE</p>
          <h1 id="hero-title">A quieter kind<br />of <em>extraordinary.</em></h1>
          <p className="hero-description">
            A considered collection of homes, shaped by light, grounded in nature, and made for the way you want to live.
          </p>
          <div className="hero-actions">
            <button type="button" className="button button-dark" onClick={() => scrollTo("residences")}>
              Discover the residences <ArrowRight size={16} />
            </button>
            <button type="button" className="text-link" onClick={() => scrollTo("story")}>
              Our point of view <ArrowDownRight size={17} />
            </button>
          </div>
          <div className="hero-proof">
            <span className="proof-icon"><Leaf size={17} /></span>
            <span><strong>Thoughtfully planned</strong><small>Nature, with room to breathe</small></span>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-art-label"><span>01 — 12</span><span>THE RESIDENCES</span></div>
          <BuildingScene selectedFloor={selectedFloor} onSelectFloor={setSelectedFloor} />
          <div className="hero-floor-control" aria-label="Choose a floor">
            <div className="floor-control-caption">EXPLORE A LEVEL</div>
            <div className="floor-control-row">
              <button
                type="button"
                aria-label="Previous floor"
                onClick={() => setSelectedFloor((floor) => Math.min(12, floor + 1))}
              >−</button>
              <span><strong>{String(selectedFloor).padStart(2, "0")}</strong><small>LEVEL</small></span>
              <button
                type="button"
                aria-label="Next floor"
                onClick={() => setSelectedFloor((floor) => Math.max(1, floor - 1))}
              >+</button>
            </div>
            <button className="view-floor-link" type="button" onClick={() => scrollTo("residences")}>
              View this floor <ArrowUpRight size={13} />
            </button>
          </div>
          <p className="scene-hint"><Move3D size={13} /> DRAG TO EXPLORE</p>
          <div className="hero-index">18°33&apos; N &nbsp; 73°47&apos; E</div>
        </div>
        <button className="scroll-cue" type="button" onClick={() => scrollTo("story")} aria-label="Scroll to discover">
          <span>SCROLL TO DISCOVER</span><ArrowDown size={14} />
        </button>
      </section>

      <section className="intro-section section-wrap" id="story">
        <div className="intro-aside">
          <p className="eyebrow"><span className="eyebrow-line" /> THE AURELIA APPROACH</p>
          <span className="section-index">01 <span>/ 04</span></span>
        </div>
        <div className="intro-content">
          <h2>More than a place<br />to <em>come home to.</em></h2>
          <div className="intro-bottom">
            <p>We believe the best homes make space for the things that matter. For slow mornings. For open windows. For knowing your neighbours — and having a little room to yourself, too.</p>
            <span className="intro-signature">Made for living well. <Sparkles size={16} /></span>
          </div>
        </div>
      </section>

      <section className="residences-section" id="residences">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> FIND YOUR PLACE</p>
              <h2>A home for your<br /><em>next chapter.</em></h2>
            </div>
            <p className="heading-note">Choose a level to see the light, the outlook, and the home that could be yours.</p>
          </div>
          <div className="floor-explorer">
            <div className="floor-list-panel">
              <div className="panel-kicker">SELECT A LEVEL <span>01 — 12</span></div>
              <div className="floor-list" role="list" aria-label="Available floors">
                {floors.map((floor) => (
                  <button
                    type="button"
                    key={floor}
                    className={floor === selectedFloor ? "floor-option selected" : "floor-option"}
                    aria-pressed={floor === selectedFloor}
                    onClick={() => setSelectedFloor(floor)}
                  >
                    <span>Level {String(floor).padStart(2, "0")}</span>
                    <span className="floor-availability">{floor > 9 ? "PENTHOUSE" : "RESIDENCES"}</span>
                    {floor === selectedFloor && <ArrowRight size={14} />}
                  </button>
                ))}
              </div>
              <p className="floor-note"><span className="status-dot" /> Now exploring level {String(selectedFloor).padStart(2, "0")}</p>
            </div>
            <div className="unit-panel">
              <div className="unit-panel-heading">
                <div><p className="eyebrow">LEVEL {String(selectedFloor).padStart(2, "0")} · TOWER A</p><h3>Homes with a view.</h3></div>
                <span className="unit-count">03 HOMES</span>
              </div>
              <div className="apartment-cards">
                {apartments.map((home, index) => (
                  <button
                    type="button"
                    key={home.id}
                    className={selectedApartment === index ? "apartment-card is-selected" : "apartment-card"}
                    aria-pressed={selectedApartment === index}
                    onClick={() => {
                      setSelectedApartment(index);
                      setTourRoom("living-room");
                    }}
                  >
                    <span className="apartment-plan-thumb" aria-hidden="true">
                      <span className={`thumb-layout layout-${index + 1}`} />
                    </span>
                    <span className="apartment-card-info">
                      <span className="apartment-card-title">{home.type}</span>
                      <span className="apartment-card-meta">{home.beds} BED <i /> {home.area} SQ.FT.</span>
                    </span>
                    <ArrowUpRight size={15} className="apartment-arrow" />
                  </button>
                ))}
              </div>
              <div className="selected-home">
                <div className="selected-home-info">
                  <span className="home-status"><span className="status-dot" /> {apartment.availability}</span>
                  <h4>{apartment.type}</h4>
                  <p>{apartment.beds} bedrooms <i /> {apartment.baths} bathrooms <i /> {apartment.balcony} sq.ft. balcony</p>
                </div>
                <div className="selected-home-price">
                  <span>STARTING FROM</span>
                  <strong>{apartment.price}</strong>
                </div>
              </div>
            </div>
          </div>
          <div className="plan-section">
            <div className="plan-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> A CLOSER LOOK</p>
              <h3>Room to move.<br /><em>Room to be.</em></h3>
              <p>A considered layout gives the everyday a little more room. Take a look around your {apartment.type.replace(/^The /, "")}.</p>
              <ul className="plan-highlights">
                <li><Check size={14} /> Open-plan living and dining</li>
                <li><Check size={14} /> En-suite primary bedroom</li>
                <li><Check size={14} /> Deep, shaded private balcony</li>
              </ul>
              <button type="button" className="button button-outline" onClick={() => openBooking()}>
                Ask about this home <ArrowRight size={15} />
              </button>
            </div>
            <div className="floor-plan-wrap">
              <div className="plan-topline"><span>TYPE {apartment.id.toUpperCase()} · TOWER A</span><span>LEVEL {String(selectedFloor).padStart(2, "0")}</span></div>
              <FloorPlan variant={selectedApartment} />
              <div className="plan-legend"><span>RESIDENCE · {apartment.area} SQ.FT.</span><span>NOT TO SCALE</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="amenities-section" id="amenities">
        <div className="amenities-image">
          <div className="garden-art" aria-hidden="true">
            <div className="garden-sun" />
            <div className="garden-building" />
            <div className="garden-trees"><i /><i /><i /><i /><i /></div>
            <div className="garden-ground" />
          </div>
          <div className="image-caption"><span>THE GARDEN, AT FIRST LIGHT</span><span>02 — 04</span></div>
        </div>
        <div className="amenities-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A MORE CONSIDERED SETTING</p>
          <h2>Find your<br />own <em>green.</em></h2>
          <p className="amenities-lede">A pocket of calm, threaded through the everyday. Designed to be lived in, not just looked at.</p>
          <div className="feature-list">
            {features.map((feature) => (
              <article className="feature-row" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
                <ArrowUpRight size={15} />
              </article>
            ))}
          </div>
          <button type="button" className="text-link dark-link" onClick={() => openBooking()}>
            Experience the setting <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="tour-section" id="tour">
        <div className="tour-heading section-wrap">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> STEP INSIDE</p>
            <h2>Take a moment.<br /><em>Look around.</em></h2>
          </div>
          <div className="tour-heading-aside">
            <p>See the whole home in one view, then step into each room for a closer look.</p>
            <span><Move3D size={14} /> INTERACTIVE 360° TOUR</span>
          </div>
        </div>
        <div className="tour-mode-switch section-wrap" role="group" aria-label="Choose a home tour view">
          <button
            type="button"
            className={tourMode === "overview" ? "tour-mode-button active" : "tour-mode-button"}
            aria-pressed={tourMode === "overview"}
            onClick={() => setTourMode("overview")}
          >
            <span>01</span> Full home
          </button>
          <button
            type="button"
            className={tourMode === "room" ? "tour-mode-button active" : "tour-mode-button"}
            aria-pressed={tourMode === "room"}
            onClick={() => setTourMode("room")}
          >
            <span>02</span> Room-by-room tour
          </button>
        </div>
        <div className="room-tour-shell">
          {tourMode === "overview"
            ? <ApartmentOverview selectedRoom={tourRoom} bedroomCount={apartment.beds} onSelectRoom={setTourRoom} />
            : <RoomTour room={tourRoom} />}
          <div className="tour-overlay">
            <span className="tour-live"><i /> {tourMode === "overview" ? `FULL HOME · ${apartment.beds} BEDROOMS` : "360° ROOM VIEW"}</span>
            <div className="tour-title">
              <span>{String(currentTourRoomIndex + 1).padStart(2, "0")} / {String(availableTourRooms.length).padStart(2, "0")}</span>
              <h3>{tourMode === "overview" ? `${currentTourRoom.label} highlighted` : currentTourRoom.label}</h3>
            </div>
            <div className="tour-controls" role="group" aria-label="Choose a room to tour">
              {availableTourRooms.map((room, index) => (
                <button
                  key={room.id}
                  type="button"
                  className={tourRoom === room.id ? "tour-tab active" : "tour-tab"}
                  aria-pressed={tourRoom === room.id}
                  onClick={() => setTourRoom(room.id)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span> {room.label}
                  {tourRoom === room.id && <ArrowUpRight size={14} />}
                </button>
              ))}
            </div>
            <span className="tour-drag-hint"><Move3D size={13} /> {tourMode === "overview" ? "DRAG TO ROTATE · SELECT A ROOM" : "DRAG TO LOOK AROUND"}</span>
          </div>
        </div>
      </section>

      <section className="visit-section" id="visit">
        <div className="visit-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</p>
          <h2>Some things are<br />better <em>in person.</em></h2>
          <p>Come by for a quiet walk through the neighbourhood and a closer look at the homes. We would love to show you around.</p>
          <div className="visit-detail"><span>FIND US</span><strong>Baner, Pune · Maharashtra</strong></div>
          <div className="visit-detail"><span>SALES GALLERY</span><strong>By appointment, every day</strong></div>
        </div>
        <div className="visit-form-panel">
          <div className="form-panel-heading"><span>01 / PRIVATE VIEWING</span><Compass size={18} /></div>
          <h3>Make a little time<br />for <em>yourself.</em></h3>
          <p>Leave us a few details and our team will be in touch to arrange your visit.</p>
          <BookingForm />
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">A</span><span>AURELIA<span className="wordmark-light"> / RESIDENCES</span></span></a>
        <p>A quieter kind of extraordinary.</p>
        <div className="footer-meta"><span>© 2026 AURELIA RESIDENCES</span><a href="#top">BACK TO TOP ↑</a><span>MADE FOR LIVING WELL</span></div>
      </footer>

      {bookingOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setBookingOpen(false);
        }}>
          <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
            <button type="button" className="modal-close" aria-label="Close booking form" onClick={() => setBookingOpen(false)}><X size={19} /></button>
            <p className="eyebrow"><span className="eyebrow-line" /> A PRIVATE VIEWING</p>
            <h2 id="booking-title">Let's find a<br /><em>time for you.</em></h2>
            <p>Tell us a little about yourself and our team will be in touch.</p>
            <BookingForm />
          </section>
        </div>
      )}
    </main>
  );
}
