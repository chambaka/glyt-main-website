const messages = {
  en: {
    brand: 'GoLyt',
    tagline: 'Go light. Explore more.',
    nav: {
      home: 'Home',
      how: 'How it works',
      guide: 'Guide',
      services: 'Services',
      pricing: 'Pricing',
      about: 'About',
      contact: 'Contact',
      faq: 'Safety & FAQs',
      book: 'Book',
      track: 'Track',
      account: 'Account',
      partner: 'Partner Portal',
      support: 'Support',
      lostAndFound: 'Lost & Found',
      terms: 'Terms',
      privacy: 'Privacy'
    },
    lang: 'DE',
    hero: {
      headline: 'Enjoy the journey. We\'ll handle the luggage.',
      support: 'Arrive at Kilimanjaro (JRO), enjoy your safari travel-light, and we deliver your luggage securely to your Zanzibar hotel.',
      ctaBook: 'Book Your Transfer',
      ctaTrack: 'Track My Bag',
      ctaLostAndFound: 'Lost & Found',
      ctaLostAndFoundShort: 'Lost & Found',
      ctaGuide: 'Traveller guide',
      priceLine: '$89 per bag · Up to 20 kg · $4 per extra kg',
      trust: {
        secure: 'Secure handling',
        tracking: 'Verified tracking',
        hotel: 'Hotel delivery'
      },
      trackPlaceholder: 'e.g. BG-000123',
      trackCta: 'Track My Bag',
      channels: {
        title: 'How are you booking?',
        individual: {
          title: 'Individual',
          body: 'Book online at the retail rate for your trip.'
        },
        businessPartner: {
          title: 'Business Partner',
          body: 'Tour operators and hotels — book guests at wholesale in the dedicated partner portal.',
          cta: 'Open partner portal'
        },
        walkIn: {
          title: 'Walk-in',
          body: 'Arriving at JRO without a booking? Officers can start walk-in at the desk.'
        }
      }
    },
    journey: {
      title: 'Safari first. Hotel delivery after.',
      lead: 'Arrive at Kilimanjaro, leave bags with GoLyt, explore the northern circuit travel-light — we transfer luggage under sealed custody to your Zanzibar hotel.',
      vs: 'then',
      youKicker: 'Safari',
      youTitle: 'Explore the safari',
      youBody: 'After international arrival at JRO, hand bags to GoLyt and enjoy your safari without hauling luggage.',
      youPath: 'JRO arrival → GoLyt intake → safari travel-light',
      bagsKicker: 'Zanzibar hotel',
      bagsTitle: 'Delivered to your hotel',
      bagsBody: 'Bags move under sealed custody via airline transfer and are delivered to the Zanzibar hotel on your booking — not a pickup desk.',
      bagsPath: 'JRO → airline → ZNZ → hotel delivery'
    },
    how: {
      title: 'How it works',
      lead: 'Book online, leave bags at JRO after arrival, enjoy safari travel-light, track five custody milestones, and receive hotel delivery in Zanzibar.',
      steps: [
        { title: 'Book & pay', body: 'Choose bags ($89 each, up to 20 kg; $4/kg excess), share JRO arrival and your Zanzibar hotel, then pay online.' },
        { title: 'Leave bags at JRO', body: 'After international arrival at Kilimanjaro, officers label, photograph, and seal bags into GoLyt custody.' },
        { title: 'Safari travel-light', body: 'Explore the northern circuit while bags transfer under sealed custody toward your Zanzibar hotel.' },
        { title: 'Hotel delivery', body: 'Bags are delivered to the Zanzibar hotel on your booking — verified handover, not a desk collection.' }
      ],
      guideCta: 'Read the full traveller guide'
    },
    guide: {
      kicker: 'Traveller guide',
      title: 'Book, pay, track to your hotel',
      lead: 'Book online, drop bags at JRO after arrival, safari travel-light, and track delivery to your Zanzibar hotel.',
      tocLabel: 'Jump to section',
      ctaBook: 'Start booking',
      ctaTrack: 'Track a bag',
      ctaFaq: 'See FAQs',
      toc: [
        { id: 'guide-need', n: '01', label: 'What you need' },
        { id: 'guide-book', n: '02', label: 'Book and pay' },
        { id: 'guide-kia', n: '03', label: 'At Kilimanjaro' },
        { id: 'track-timeline', n: '04', label: 'Tracking timeline' },
        { id: 'guide-tips', n: '05', label: 'Tips' }
      ],
      flow: [
        { title: 'Quote', body: 'Bags + optional kg' },
        { title: 'Travel', body: 'Flights + hotel' },
        { title: 'Pay', body: 'Card (CRDB) / mobile money' },
        { title: 'KIA', body: 'Hand over bags' },
        { title: 'Track', body: 'Five updates' },
        { title: 'Hotel', body: 'Delivered' }
      ],
      sections: [
        {
          id: 'guide-need',
          title: 'What you need',
          lead: 'Have these ready before you open Book Luggage Transfer.',
          bullets: [
            'Email and mobile number',
            'Passport details for your account',
            'International arrival flight into JRO',
            'Zanzibar hotel name (required for delivery)',
            'Bag count and approximate total weight (excess above 20 kg is charged per kg)',
            'Card (CRDB online) or mobile money to pay online'
          ],
          note: 'The amount you pay online is the GoLyt service fee (retail rate + any excess). Airline transfer paperwork is handled by GoLyt Finance — you do not upload those documents. Business Partners book via the partner portal; walk-ins use the JRO desk.'
        },
        {
          id: 'guide-book',
          title: 'Book and pay on the website',
          lead: 'Bags are accepted at JRO only after payment succeeds.',
          steps: [
            'Register or sign in on Account.',
            'Open Book Luggage Transfer, enter bag count and optional estimated weight, then get a quote (valid 48 hours). Excess above 20 kg uses the published per-kg rate.',
            'Enter travel details and your Zanzibar hotel.',
            'Confirm the booking — status stays awaiting payment until you pay.',
            'Pay by card (CRDB online) or mobile money. When payment succeeds, the booking opens for officers.',
            'Save your booking number and any confirmation email.'
          ],
          note: 'Unpaid bookings cannot have bags registered. Finish Pay from Book or later from Account. Extra bags or overweight at KIA may create an intake top-up before officers can receive bags.'
        },
        {
          id: 'guide-kia',
          title: 'At Kilimanjaro',
          lead: 'Bring bags to GoLyt officers with ID that matches your booking.',
          bullets: [
            'Booking number (from Account or email)',
            'Passport / ID',
            'Bags and any airline tags still attached'
          ],
          note: 'Officers photograph and seal each bag, then give you a private tracking link.'
        },
        {
          id: 'guide-tips',
          title: 'Tips',
          lead: 'Small habits that keep the trip smooth.',
          bullets: [
            'Save tracking links before you fly — they do not show your passport number.',
            'If a quote expires, request a new one on Book.',
            'Arriving without a website booking? Officers can help with walk-in at the JRO desk.',
            'Need help with a bag in transit? Use Support or Contact from your account.'
          ]
        }
      ],
      timelineTitle: 'What Track shows',
      timelineLead: 'Tracking is custody updates — not live GPS.',
      timeline: [
        { label: 'Collected at Kilimanjaro', hint: 'Officers received your bag at JRO' },
        { label: 'Departed for Zanzibar', hint: 'Flight departure confirmed' },
        { label: 'Received in Zanzibar', hint: 'Received by Zanzibar officers' },
        { label: 'In Transit to Hotel', hint: 'On the way to your hotel' },
        { label: 'Delivered at Hotel', hint: 'Verified handover at the hotel on your booking' }
      ],
      foot: 'Ready when you are — book online, then travel light to Zanzibar.'
    },
    services: {
      title: 'Services',
      lead: 'Corridor transfer plus bag tracking on a private link. More routes unlock as operations expand.',
      empty: 'Product details will appear when the API is reachable.',
      loading: 'Loading product…'
    },
    homePricing: {
      title: 'Simple, transparent pricing',
      amount: '$89',
      per: 'Per bag · Up to 20 kg',
      allowance: 'Up to 20 kg included',
      excess: '$4 per additional kg',
      cta: 'Book Your Transfer',
      note: '$89 per bag · up to 20 kg · $4 per additional kg',
      includes: [
        'Collection at Kilimanjaro Airport',
        'Secure baggage handling',
        'Airline transfer to Zanzibar',
        'Verified baggage tracking',
        'Delivery to your Zanzibar hotel'
      ]
    },
    homePartners: {
      kicker: 'GoLyt Business Partners',
      title: 'Elevate your guests’ experience.',
      lead: 'Partner with GoLyt to offer seamless luggage transfers between Kilimanjaro and Zanzibar — safari travel-light, hotel delivery included.',
      audiences: [
        'International tour operators',
        'Destination management companies',
        'Travel agencies',
        'Hotel partners'
      ],
      benefits: 'Dedicated dashboard · Preferential commercial terms · Individual and group bookings · Verified tracking · Performance reporting',
      ctaJoin: 'Become a Business Partner',
      ctaLogin: 'Existing Partner Login'
    },
    homeFaq: {
      title: 'Frequently asked questions',
      lead: 'Quick answers about safari travel-light and hotel delivery.',
      more: 'See all Safety & FAQs'
    },
    whatsapp: {
      label: 'Chat on WhatsApp',
      href: 'https://wa.me/255777000111',
      message: 'Hello GoLyt — I have a question about luggage transfer to my Zanzibar hotel.'
    },
    homeTrack: {
      title: 'Track your bag',
      lead: 'Enter your bag number to follow custody updates.',
      placeholder: 'e.g. BG-000123',
      cta: 'Track My Bag',
      tokenHint: 'Have a tracking token? Open full Track.'
    },
    pricing: {
      title: 'Pricing',
      lead: '$89 per bag · up to 20 kg included · $4 per additional kg. Quotes are transparent before you pay.',
      per: 'per bag',
      note: 'Final charge follows your quotation. Card (CRDB) is primary; mobile money is also available.',
      empty: 'Retail pricing is not available yet. Please check back shortly.',
      loading: 'Loading pricing…'
    },
    about: {
      title: 'About GoLyt',
      lead: 'Arrive at Kilimanjaro, enjoy safari travel-light — GoLyt delivers luggage to your Zanzibar hotel.',
      body: 'GoLyt’s pilot is built for travellers who land at JRO, proceed on safari, and want bags delivered to their Zanzibar hotel under sealed custody. Intake at Kilimanjaro, airline transfer, then verified hotel delivery — with five private tracking milestones (not live GPS). This site is for travellers; officers use the ops app and console. Tour operators and hotels book via the Business Partner portal.',
      values: [
        { title: 'Travel light on safari', body: 'Leave bags at JRO after arrival and explore without hauling luggage.' },
        { title: 'Verified tracking', body: 'Five custody milestones on a private track link through hotel delivery.' },
        { title: 'Hotel delivery', body: 'Bags finish at the Zanzibar hotel on your booking — not a pickup desk.' }
      ]
    },
    contact: {
      title: 'Contact',
      lead: 'Questions about booking, JRO intake, tracking, or hotel delivery.',
      desk: 'Traveller support',
      place: 'Bags are delivered to the Zanzibar hotel on your booking (confirm on your track link)',
      hours: 'Daily 08:00–20:00 EAT',
      phone: '+255 000 000 000',
      email: 'hello@golyt.example',
      formTitle: 'Send a message',
      subject: 'Subject',
      message: 'Message',
      send: 'Send',
      signedInNote: 'Signed-in messages open a support ticket on your account.',
      guestNote: 'Guests can email us directly. Sign in to open a tracked support ticket.',
      sent: 'Message sent.'
    },
    faq: {
      title: 'Safety & FAQs',
      items: [
        { q: 'Do I fly with my bags to Zanzibar?', a: 'No. After you arrive at Kilimanjaro (JRO), leave bags with GoLyt, enjoy safari travel-light, and we transfer luggage under sealed custody to your Zanzibar hotel.' },
        { q: 'Can I track my bags?', a: 'Yes. Use your bag number (and private token) to follow the five milestones: Collected at Kilimanjaro → Departed for Zanzibar → Received in Zanzibar → In Transit to Hotel → Delivered at Hotel.' },
        { q: 'Where do bags go?', a: 'JRO intake → sealed custody → departed for Zanzibar → received in Zanzibar → in transit to hotel → delivered at the hotel on your booking.' },
        { q: 'Do I collect at a Zanzibar desk?', a: 'No. The normal end state is hotel delivery to the Zanzibar hotel named on your booking — not airport desk collection.' },
        { q: 'Is handling secure?', a: 'Yes. Officers photograph and seal each bag. Prohibited items are refused at intake. Verified hotel handover completes delivery.' },
        { q: 'Do I need a mobile app?', a: 'No for the pilot. Book and track on this website. Officers use a separate ops app.' },
        { q: 'Is there live GPS tracking?', a: 'No. Tracking is five status-based custody milestones on a private link — not live maps or GPS.' },
        { q: 'How do I pay?', a: 'Retail is $89 per bag (up to 20 kg) plus $4 per additional kg. Pay by card (CRDB online) or mobile money. Airline transfer costs are handled by GoLyt Finance.' },
        { q: 'Who receives the bags?', a: 'Delivery is to the Zanzibar hotel on your booking, with identity checks as required by officers.' },
        { q: 'What if a bag is missing?', a: 'Use Lost & Found on this website — whether or not you travelled with GoLyt. We open a CX case and follow up.' }
      ]
    },
    lostAndFound: {
      title: 'Lost & Found',
      lead: 'Report a missing bag — whether you used GoLyt or not. We open a CX case and follow up.',
      pathLabel: 'Did you use GoLyt?',
      pathGolyt: 'I used GoLyt',
      pathOther: 'I did not use GoLyt',
      golytHint: 'Share a bag code or booking number if you have one — it helps CX match your trip faster.',
      otherHint: 'Airport-style report: flight, arrival date, and where you last saw the bag.',
      fullName: 'Full name',
      phone: 'Phone',
      email: 'Email',
      lastSeen: 'Last seen location',
      locations: [
        { value: 'KIA', label: 'KIA / JRO' },
        { value: 'IN_TRANSIT', label: 'In transit' },
        { value: 'ZNZ', label: 'Zanzibar (ZNZ)' },
        { value: 'HOTEL', label: 'Hotel' },
        { value: 'OTHER', label: 'Other' }
      ],
      bagDescription: 'Bag description',
      bagDescriptionHint: 'Type, colour, size, distinctive marks',
      photoNote: 'Photo note (optional)',
      photoNoteHint: 'Describe any photo you can send later — uploads come in a later release',
      bagCode: 'Bag code',
      bagCodeHint: 'e.g. BG-000123',
      bookingNumber: 'Booking number',
      bookingNumberHint: 'e.g. BK-…',
      travelDate: 'Travel date',
      airlineFlight: 'Airline / flight number',
      airlineFlightHint: 'e.g. KQ 480',
      arrivalDate: 'Arrival date',
      hotelName: 'Hotel or stay name',
      hotelNameHint: 'Where you expected the bag',
      details: 'Additional details',
      detailsHint: 'Anything else that helps CX find the bag',
      consent: 'I agree GoLyt may contact me about this Lost & Found report.',
      consentRequired: 'Please confirm consent to submit.',
      submit: 'Submit report',
      sending: 'Submitting…',
      sent: 'Report received.',
      successTitle: 'Report received',
      successBody: 'Thank you. Your Lost & Found report is with GoLyt CX.',
      caseLabel: 'Reference',
      followUp: 'An officer will follow up using the contact details you provided. Keep this reference handy.',
      supportCta: 'Support',
      contactCta: 'Contact'
    },
    terms: {
      title: 'Terms of use',
      body: [
        'GoLyt provides sealed luggage transfer for travellers who want freedom and convenience on the JRO → ZNZ corridor.',
        'Bookings are confirmed when travel details are accepted and payment succeeds.',
        'Prohibited items must not be presented. Officers may refuse bags that fail intake checks.',
        'Hotel delivery requires identity verification matching the booking where applicable.',
        'These pilot terms may be updated as the service expands.'
      ]
    },
    privacy: {
      title: 'Privacy',
      body: [
        'We collect identity, contact, travel, and luggage details needed to run custody and hotel delivery.',
        'Track links use private tokens — do not share them publicly.',
        'Staff access is role-limited. Customer accounts use separate sign-in from officer accounts.',
        'Payment provider data will be handled under provider and local requirements when payments go live.',
        'Contact us to request account updates during the pilot.'
      ]
    },
    book: {
      title: 'Book with GoLyt',
      lead: 'Book luggage transfer from Kilimanjaro intake to your Zanzibar hotel — so you can safari travel-light.',
      welcome: 'You’re in the right place.',
      welcomeBody: 'Pay online ($89/bag up to 20 kg; $4/kg excess), leave bags at JRO after arrival, enjoy safari, track five milestones, and receive hotel delivery in Zanzibar.',
      corridor: 'JRO → ZNZ hotel delivery',
      steps: {
        bags: 'Journey',
        quote: 'Baggage',
        travel: 'Guest',
        confirm: 'Payment',
        done: 'Done'
      },
      stepBagsTitle: 'Your journey',
      stepBagsLead: 'Arrive JRO, safari travel-light, bags delivered to your Zanzibar hotel. How many bags?',
      stepQuoteTitle: 'Baggage quote',
      stepQuoteLead: 'Transparent total for your bags before guest details.',
      stepTravelTitle: 'Guest details',
      stepTravelLead: 'Your JRO arrival, onward plans, and Zanzibar hotel — the hotel is the delivery destination.',
      stepConfirmTitle: 'Payment',
      stepConfirmLead: 'Pay GoLyt’s service fee now. Airline transfer payment is handled by GoLyt Finance before dispatch.',
      stepDoneTitle: 'You’re booked',
      stepDoneLead: 'Payment confirmed. Here is what happens next on the corridor.',
      product: 'Product',
      bags: 'Number of bags',
      bagHint: 'Count bags you will leave at JRO for separate airline transfer.',
      estimatedWeight: 'Estimated weight per bag (kg)',
      estimatedWeightHint: 'Optional. Used to estimate excess weight above the allowance.',
      estimatedWeightPlaceholder: 'e.g. 23',
      perBag: 'per bag',
      continueQuote: 'Continue to guest details',
      quote: 'Get quote',
      quoteReady: 'Quote ready',
      quoteSummary: 'Quote summary',
      quoteBase: 'Base',
      quoteExcess: 'Excess weight',
      quoteTotalLine: 'Total',
      expires: 'Valid until',
      changeSelection: 'Change bag count',
      continueTravel: 'Confirm baggage & continue to payment',
      travel: 'Travel details',
      arrivalGroup: 'JRO arrival',
      znzGroup: 'Zanzibar onward',
      extrasGroup: 'Optional details',
      flight: 'International arrival flight',
      kiaDate: 'JRO arrival date',
      znzDate: 'Zanzibar arrival date',
      znzDeparture: 'Zanzibar departure date',
      bagTravelHint:
        'Bags fly the day after you arrive in Zanzibar, within two days, and before you leave.',
      stayDatesRequired: 'Enter KIA arrival, Zanzibar arrival, and Zanzibar departure dates.',
      znzBeforeKia: 'Zanzibar arrival must be on or after your KIA arrival date.',
      departureTooSoon:
        'Zanzibar departure must be at least two days after your Zanzibar arrival so bags can transfer.',
      znzFlight: 'Zanzibar flight',
      addFlightOption: 'Other / add flight…',
      addIntlFlight: 'Enter your international arrival flight (e.g. KQ 480)',
      addZnzFlight: 'Enter your Zanzibar flight (e.g. PW 714)',
      operator: 'Tour operator',
      operatorPlaceholder: 'Select a tour operator (optional)',
      addOperatorOption: 'Other / add tour operator…',
      addOperatorPrompt: 'Enter your tour operator name',
      reference: 'Booking reference',
      hotel: 'Zanzibar hotel (delivery destination)',
      hotelRequired: 'Choose the Zanzibar hotel where bags must be delivered.',
      addHotelOption: 'Other / add hotel…',
      addHotelPrompt: 'Enter your Zanzibar hotel name',
      notes: 'Notes for officers',
      back: 'Back',
      create: 'Create booking',
      needAccountTitle: 'Almost there',
      needAccount: 'Sign in or create a free account to turn this quote into a booking. Your quote stays ready.',
      signInCta: 'Sign in to continue',
      payProvider: 'Payment method',
      mobileMoney: 'Mobile money',
      card: 'Card (CRDB)',
      payStub: 'Pay now',
      payNote: 'Most travellers pay by card via CRDB Bank online payments. This is GoLyt’s service fee — airline transfer payment is completed later by Finance before bags fly.',
      bookingReady: 'Booking created',
      bookingReadyBody: 'Your trip is reserved. Complete payment to confirm and open the booking for KIA officers.',
      paidReady: 'Payment confirmed',
      nextKia: 'After arrival at JRO, hand bags to a GoLyt officer. They seal them and prepare the transfer toward your hotel.',
      nextTrack: 'After intake you receive a private tracking link for each bag.',
      nextHotel: 'Bags are delivered to the Zanzibar hotel on your booking — not collected at a pickup desk.',
      viewAccount: 'View my bookings',
      goTrack: 'Open bag tracking',
      bookAnother: 'Book another trip',
      quoting: 'Getting your quote…',
      creating: 'Creating booking…',
      paying: 'Starting payment…',
      emptyPricing: 'Retail pricing is not available yet. Please check back shortly.',
      retryPricing: 'Try again',
      quoteKept: 'Your quote is saved. After you sign in, we’ll bring you straight back to finish the booking.',
      resumeTitle: 'Finish your booking',
      resumeBody: 'You have a saved quote waiting. Continue to add travel details and create your booking.',
      resumeCta: 'Continue booking',
      resumeReady: 'Welcome back — your quote is ready. Add travel details to create the booking.',
      declarationsTitle: 'Terms & declaration',
      termsAccept: 'I accept the GoLyt terms of service',
      personalEffects: 'I declare bags contain personal effects only (no prohibited items)',
      termsRequired: 'Accept the terms to continue.',
      personalEffectsRequired: 'Confirm personal effects declaration to continue.'
    },
    track: {
      title: 'Bag tracking',
      lead: 'Follow the five custody milestones from Kilimanjaro intake to Zanzibar hotel delivery. Enter your bag number and token.',
      code: 'Bag number',
      token: 'Tracking token',
      submit: 'Track My Bag',
      updated: 'Last updated',
      pickup: 'Hotel delivery',
      timeline: 'Custody timeline',
      openPage: 'Open printable track page',
      supportCta: 'Need assistance? Contact GoLyt support',
      itineraryTitle: 'Itinerary',
      itineraryBody: 'JRO arrival and hotel delivery details appear when linked to your booking.',
      itineraryStub: 'Itinerary details will show once your bag is linked to a paid booking.',
      notificationsTitle: 'Notifications',
      notificationsBody: 'Custody alerts for this bag.',
      notificationsStub: 'Email and SMS alerts are enabled for booked trips. Check your inbox for custody updates.',
      milestones: [
        'Collected at Kilimanjaro',
        'Departed for Zanzibar',
        'Received in Zanzibar',
        'In Transit to Hotel',
        'Delivered at Hotel'
      ]
    },
    account: {
      title: 'Your account',
      leadGuest: 'Sign in to manage bookings, or create a free account before you leave bags at JRO.',
      leadSignedIn: 'Your profile and bookings — quote, pay, JRO intake, safari travel-light, hotel delivery in Zanzibar.',
      signIn: 'Sign in',
      register: 'Register',
      fullName: 'Full name',
      email: 'Email',
      phone: 'Phone',
      password: 'Password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      forgotPassword: 'Forgot password',
      forgotEmail: 'Email for reset',
      forgotHint: 'We send a short code to this email address.',
      forgotEmailTitle: 'Email reset',
      sendEmailCode: 'Send email code',
      sendingCode: 'Sending…',
      emailCode: 'Email code',
      emailCodePlaceholder: '5-character code',
      emailCodeHint: 'Enter the code from your email, then set a new password.',
      emailCodeRequired: 'Enter the email code to continue.',
      continueToPassword: 'Continue',
      backToCode: 'Back to email code',
      newPassword: 'New password',
      passwordRequirements: 'Password requirements',
      passwordUpdated: 'Password updated',
      setNewPassword: 'Set new password',
      savingPassword: 'Saving…',
      resendEmail: 'Resend email',
      nationality: 'Nationality',
      passport: 'Passport number',
      createAccount: 'Create account',
      signOut: 'Sign out',
      bookings: 'My bookings',
      bookingsCount: '{n} bookings',
      noBookings: 'No bookings yet.',
      noBookingsBody: 'When you book and pay for a GoLyt service, your trip details will show up here.',
      bookCta: 'Book Luggage Transfer',
      bookAnotherCta: 'Book another',
      cancel: 'Cancel booking',
      cancelling: 'Cancelling…',
      depart: 'Depart',
      legKia: 'JRO',
      legZnz: 'ZNZ arrive',
      receipt: 'Trip details',
      openNext: 'Paid and open for JRO officers. Hand bags at Kilimanjaro after arrival — tracking links after intake; delivery is to your Zanzibar hotel.',
      pendingPay: 'Awaiting your payment. Complete pay on Book to open this booking for officers.',
      trackCta: 'Track a bag',
      status: {
        open: 'Open',
        pending_payment: 'Awaiting payment',
        cancelled: 'Cancelled',
        completed: 'Completed',
        closed: 'Closed',
        paid: 'Paid'
      }
    },
    support: {
      title: 'Support',
      lead: 'Message GoLyt about a booking, bag in custody, or hotel delivery. Signed-in travellers get a private ticket thread.',
      needAccountTitle: 'Sign in for tickets',
      needAccount: 'Create or sign in to your customer account to open a support ticket and follow replies.',
      signInCta: 'Go to account',
      openTicket: 'Open ticket',
      composeLead: 'Describe what you need help with. Include your booking number if you have one.',
      sending: 'Sending…',
      sent: 'Ticket sent — we will follow up on this thread.',
      yourTickets: 'Your tickets',
      noTickets: 'No tickets yet.'
    },
    footer: {
      rights: 'GoLyt · Arrive JRO · Safari travel-light · Hotel delivery in Zanzibar',
      ops: 'Officers use the GoLyt ops app and console.',
      discover: 'Discover',
      support: 'Support'
    },
    common: {
      select: 'Select…',
      error: 'Something went wrong.',
      needQuote: 'Get a quote first.'
    }
  },
  de: {
    brand: 'GoLyt',
    tagline: 'Leicht reisen. Mehr entdecken.',
    nav: {
      home: 'Start',
      how: 'So funktioniert’s',
      guide: 'Reiseführer',
      services: 'Leistungen',
      pricing: 'Preise',
      about: 'Über uns',
      contact: 'Kontakt',
      faq: 'Sicherheit & FAQ',
      book: 'Buchen',
      track: 'Sendungsverfolgung',
      account: 'Konto',
      partner: 'Partnerportal',
      support: 'Support',
      lostAndFound: 'Fundsachen',
      terms: 'AGB',
      privacy: 'Datenschutz'
    },
    lang: 'EN',
    hero: {
      headline: 'Genießen Sie die Reise. Wir kümmern uns ums Gepäck.',
      support: 'Ankunft am Kilimanjaro (JRO), Safari ohne Ballast — wir liefern Ihr Gepäck sicher an Ihr Sansibar-Hotel.',
      ctaBook: 'Transfer buchen',
      ctaTrack: 'Gepäck verfolgen',
      ctaLostAndFound: 'Fundsachen',
      ctaLostAndFoundShort: 'Fundsachen',
      ctaGuide: 'Reiseführer',
      priceLine: '89 $ pro Gepäckstück · Bis 20 kg · 4 $ je Extra-kg',
      trust: {
        secure: 'Sichere Handhabung',
        tracking: 'Verifizierte Verfolgung',
        hotel: 'Hotelzustellung'
      },
      trackPlaceholder: 'z. B. BG-000123',
      trackCta: 'Gepäck verfolgen',
      channels: {
        title: 'Wie möchten Sie buchen?',
        individual: {
          title: 'Privat',
          body: 'Online zum Endkundenpreis für Ihre Reise buchen.'
        },
        businessPartner: {
          title: 'Geschäftspartner',
          body: 'Reiseveranstalter und Hotels — Gäste zum Großhandelspreis im Partnerportal buchen.',
          cta: 'Partnerportal öffnen'
        },
        walkIn: {
          title: 'Vor Ort',
          body: 'Ohne Buchung am JRO? Mitarbeitende starten Walk-in am Schalter.'
        }
      }
    },
    journey: {
      title: 'Zuerst Safari. Dann Hotelzustellung.',
      lead: 'Ankunft am Kilimanjaro, Gepäck bei GoLyt lassen, nördliche Safari leicht genießen — wir transferieren versiegelt an Ihr Sansibar-Hotel.',
      vs: 'dann',
      youKicker: 'Safari',
      youTitle: 'Safari entdecken',
      youBody: 'Nach der internationalen Ankunft am JRO Gepäck bei GoLyt abgeben und die Safari ohne Ballast genießen.',
      youPath: 'JRO-Ankunft → GoLyt-Annahme → Safari leicht',
      bagsKicker: 'Sansibar-Hotel',
      bagsTitle: 'Zustellung an Ihr Hotel',
      bagsBody: 'Gepäck reist unter versiegelter Aufsicht per Airline-Transfer und wird an das Sansibar-Hotel Ihrer Buchung geliefert — kein Abholschalter.',
      bagsPath: 'JRO → Airline → ZNZ → Hotelzustellung'
    },
    how: {
      title: 'So funktioniert’s',
      lead: 'Online buchen, Gepäck nach der Ankunft am JRO abgeben, Safari leicht genießen, fünf Meilensteine verfolgen, Hotelzustellung in Sansibar.',
      steps: [
        { title: 'Buchen & zahlen', body: 'Gepäck wählen (89 $ je Stück bis 20 kg; 4 $/kg Extra), JRO-Ankunft und Sansibar-Hotel angeben, online zahlen.' },
        { title: 'Gepäck am JRO abgeben', body: 'Nach der internationalen Ankunft kennzeichnen, fotografieren und versiegeln Mitarbeitende Ihr Gepäck.' },
        { title: 'Safari leicht', body: 'Nördliche Safari genießen, während Gepäck versiegelt Richtung Sansibar-Hotel transferiert wird.' },
        { title: 'Hotelzustellung', body: 'Zustellung an das Sansibar-Hotel Ihrer Buchung — verifizierte Übergabe, keine Schalterabholung.' }
      ],
      guideCta: 'Vollständigen Reiseführer lesen'
    },
    guide: {
      kicker: 'Reiseführer',
      title: 'Buchen, zahlen, bis zum Hotel verfolgen',
      lead: 'Kurzer Überblick: Angebot, Hotel, Online-Zahlung, Abgabe am JRO und Zustellung in Sansibar.',
      tocLabel: 'Zum Abschnitt',
      ctaBook: 'Buchung starten',
      ctaTrack: 'Gepäck verfolgen',
      ctaFaq: 'FAQ ansehen',
      toc: [
        { id: 'guide-need', n: '01', label: 'Was Sie brauchen' },
        { id: 'guide-book', n: '02', label: 'Buchen und zahlen' },
        { id: 'guide-kia', n: '03', label: 'Am Kilimanjaro' },
        { id: 'track-timeline', n: '04', label: 'Tracking-Zeitlinie' },
        { id: 'guide-tips', n: '05', label: 'Tipps' }
      ],
      flow: [
        { title: 'Angebot', body: 'Gepäck + optional kg' },
        { title: 'Reise', body: 'Flüge + Hotel' },
        { title: 'Zahlen', body: 'Karte (CRDB) / Mobile Money' },
        { title: 'JRO', body: 'Gepäck abgeben' },
        { title: 'Track', body: 'Fünf Updates' },
        { title: 'Hotel', body: 'Zugestellt' }
      ],
      sections: [
        {
          id: 'guide-need',
          title: 'Was Sie brauchen',
          lead: 'Bereithalten, bevor Sie „Transfer buchen“ öffnen.',
          bullets: [
            'E-Mail und Mobilnummer',
            'Passdaten für Ihr Konto',
            'Internationaler Ankunftsflug nach JRO',
            'Name des Sansibar-Hotels (für die Zustellung erforderlich)',
            'Anzahl Gepäckstücke und ungefähres Gesamtgewicht (über 20 kg wird pro kg berechnet)',
            'Karte (CRDB online) oder Mobile Money zur Online-Zahlung'
          ],
          note: 'Der Online-Betrag ist die GoLyt-Servicegebühr (Endkundenpreis + Überschreitung). Airline-Papiere erledigt GoLyt Finance. Geschäftspartner buchen im Partnerportal; Walk-ins am JRO-Schalter.'
        },
        {
          id: 'guide-book',
          title: 'Auf der Website buchen und zahlen',
          lead: 'Gepäck wird am JRO erst nach erfolgreicher Zahlung angenommen.',
          steps: [
            'Registrieren oder im Konto anmelden.',
            'Transfer buchen öffnen, Gepäckanzahl und optional Gewicht eingeben, Angebot holen (48 Stunden gültig).',
            'Reisedaten und Sansibar-Hotel eingeben.',
            'Buchung bestätigen — Status bleibt zahlungspflichtig, bis Sie zahlen.',
            'Mit Karte (CRDB) oder Mobile Money zahlen. Nach Erfolg ist die Buchung für Mitarbeitende offen.',
            'Buchungsnummer und Bestätigungsmail speichern.'
          ],
          note: 'Unbezahlte Buchungen können kein Gepäck registrieren. Extra-Gepäck oder Übergewicht am JRO kann eine Nachzahlung erfordern.'
        },
        {
          id: 'guide-kia',
          title: 'Am Kilimanjaro',
          lead: 'Bringen Sie Gepäck zu GoLyt-Mitarbeitenden mit Ausweis passend zur Buchung.',
          bullets: [
            'Buchungsnummer (Konto oder E-Mail)',
            'Pass / Ausweis',
            'Gepäck und ggf. Airline-Anhänger'
          ],
          note: 'Mitarbeitende fotografieren und versiegeln jedes Stück und geben Ihnen einen privaten Tracking-Link.'
        },
        {
          id: 'guide-tips',
          title: 'Tipps',
          lead: 'Kleine Gewohnheiten für eine ruhige Reise.',
          bullets: [
            'Tracking-Links vor dem Abflug speichern — ohne Passnummer.',
            'Abgelaufenes Angebot? Neues auf Buchen anfordern.',
            'Ohne Website-Buchung? Hilfe am JRO-Schalter.',
            'Hilfe unterwegs? Support oder Kontakt aus dem Konto.'
          ]
        }
      ],
      timelineTitle: 'Was Track zeigt',
      timelineLead: 'Tracking sind Statusupdates — kein Live-GPS.',
      timeline: [
        { label: 'Collected at Kilimanjaro', hint: 'Mitarbeitende haben Ihr Gepäck am JRO angenommen' },
        { label: 'Departed for Zanzibar', hint: 'Abflug bestätigt' },
        { label: 'Received in Zanzibar', hint: 'Von Sansibar-Team empfangen' },
        { label: 'In Transit to Hotel', hint: 'Auf dem Weg zu Ihrem Hotel' },
        { label: 'Delivered at Hotel', hint: 'Verifizierte Übergabe im gebuchten Hotel' }
      ],
      foot: 'Bereit? Online buchen und leicht nach Sansibar reisen.'
    },
    services: {
      title: 'Leistungen',
      lead: 'Korridor-Transfer plus Gepäck-Tracking über privaten Link. Weitere Routen folgen.',
      empty: 'Produktdetails erscheinen, sobald die API erreichbar ist.',
      loading: 'Produkt wird geladen…'
    },
    homePricing: {
      title: 'Einfache, transparente Preise',
      amount: '89 $',
      per: 'Pro Gepäckstück · Bis 20 kg',
      allowance: 'Bis 20 kg inklusive',
      excess: '4 $ je zusätzlichem kg',
      cta: 'Transfer buchen',
      note: '89 $ pro Gepäckstück · bis 20 kg · 4 $ je zusätzlichem kg',
      includes: [
        'Annahme am Kilimanjaro Airport',
        'Sichere Gepäckhandhabung',
        'Airline-Transfer nach Sansibar',
        'Verifizierte Verfolgung',
        'Zustellung an Ihr Sansibar-Hotel'
      ]
    },
    homePartners: {
      kicker: 'GoLyt Geschäftspartner',
      title: 'Verbessern Sie das Erlebnis Ihrer Gäste.',
      lead: 'Partnern Sie mit GoLyt für nahtlosen Gepäcktransfer zwischen Kilimanjaro und Sansibar — Safari leicht, Hotelzustellung inklusive.',
      audiences: [
        'Internationale Reiseveranstalter',
        'Destination Management Companies',
        'Reisebüros',
        'Hotelpartner'
      ],
      benefits: 'Eigenes Dashboard · Vorzugskonditionen · Einzel- und Gruppenbuchungen · Verifiziertes Tracking · Reporting',
      ctaJoin: 'Geschäftspartner werden',
      ctaLogin: 'Partner-Login'
    },
    homeFaq: {
      title: 'Häufige Fragen',
      lead: 'Kurzantworten zu Safari leicht und Hotelzustellung.',
      more: 'Alle Sicherheit & FAQ ansehen'
    },
    whatsapp: {
      label: 'Per WhatsApp chatten',
      href: 'https://wa.me/255777000111',
      message: 'Hallo GoLyt — ich habe eine Frage zum Gepäcktransfer zu meinem Sansibar-Hotel.'
    },
    homeTrack: {
      title: 'Gepäck verfolgen',
      lead: 'Geben Sie Ihre Gepäcknummer ein, um Statusupdates zu sehen.',
      placeholder: 'z. B. BG-000123',
      cta: 'Gepäck verfolgen',
      tokenHint: 'Haben Sie ein Token? Vollständiges Tracking öffnen.'
    },
    pricing: {
      title: 'Preise',
      lead: '89 $ pro Gepäckstück · bis 20 kg inklusive · 4 $ je zusätzlichem kg. Transparente Angebote vor der Zahlung.',
      per: 'pro Gepäckstück',
      note: 'Endbetrag folgt Ihrem Angebot. Karte (CRDB) ist primär; Mobile Money ist möglich.',
      empty: 'Endkundenpreise sind noch nicht verfügbar. Bitte später erneut prüfen.',
      loading: 'Preise werden geladen…'
    },
    about: {
      title: 'Über GoLyt',
      lead: 'Ankunft am Kilimanjaro, Safari leicht — GoLyt liefert Gepäck an Ihr Sansibar-Hotel.',
      body: 'Der GoLyt-Pilot ist für Reisende, die am JRO landen, auf Safari gehen und Gepäck an ihr Sansibar-Hotel geliefert haben möchten. Annahme am Kilimanjaro, Airline-Transfer, dann verifizierte Hotelzustellung — mit fünf privaten Tracking-Meilensteinen (kein Live-GPS). Diese Website ist für Reisende; Mitarbeitende nutzen Ops-App und Konsole. Reiseveranstalter und Hotels buchen im Geschäftspartner-Portal.',
      values: [
        { title: 'Safari leicht', body: 'Gepäck nach der Ankunft am JRO abgeben und ohne Ballast entdecken.' },
        { title: 'Verifizierte Verfolgung', body: 'Fünf Statusmeilensteine auf privatem Link bis zur Hotelzustellung.' },
        { title: 'Hotelzustellung', body: 'Gepäck endet im Sansibar-Hotel Ihrer Buchung — kein Abholschalter.' }
      ]
    },
    contact: {
      title: 'Kontakt',
      lead: 'Fragen zu Buchung, JRO-Annahme, Tracking oder Hotelzustellung.',
      desk: 'Reisenden-Support',
      place: 'Gepäck wird an das Sansibar-Hotel Ihrer Buchung geliefert (Details auf dem Track-Link)',
      hours: 'Täglich 08:00–20:00 EAT',
      phone: '+255 000 000 000',
      email: 'hello@golyt.example',
      formTitle: 'Nachricht senden',
      subject: 'Betreff',
      message: 'Nachricht',
      send: 'Senden',
      signedInNote: 'Angemeldete Nachrichten öffnen ein Support-Ticket.',
      guestNote: 'Gäste können uns direkt mailen. Anmelden für ein verfolgtes Ticket.',
      sent: 'Nachricht gesendet.'
    },
    faq: {
      title: 'Sicherheit & FAQ',
      items: [
        { q: 'Fliege ich mit meinem Gepäck nach Sansibar?', a: 'Nein. Nach der Ankunft am Kilimanjaro (JRO) Gepäck bei GoLyt lassen, Safari leicht genießen — wir transferieren versiegelt an Ihr Sansibar-Hotel.' },
        { q: 'Kann ich mein Gepäck verfolgen?', a: 'Ja. Mit Gepäcknummer (und Token) folgen Sie den fünf Meilensteinen: Collected at Kilimanjaro → Departed for Zanzibar → Received in Zanzibar → In Transit to Hotel → Delivered at Hotel.' },
        { q: 'Wohin geht das Gepäck?', a: 'JRO-Annahme → versiegelt → Abflug nach Sansibar → Empfang Sansibar → unterwegs zum Hotel → zugestellt am Hotel Ihrer Buchung.' },
        { q: 'Hole ich am Sansibar-Schalter ab?', a: 'Nein. Normalfall ist Hotelzustellung an das Hotel Ihrer Buchung — keine Flughafen-Schalterabholung.' },
        { q: 'Ist die Handhabung sicher?', a: 'Ja. Jedes Stück wird fotografiert und versiegelt. Verbotene Gegenstände werden abgelehnt. Verifizierte Hotelübergabe schließt ab.' },
        { q: 'Brauche ich eine App?', a: 'Nein im Pilot. Buchen und tracken auf dieser Website. Mitarbeitende nutzen eine eigene Ops-App.' },
        { q: 'Gibt es Live-GPS?', a: 'Nein. Tracking sind fünf Statusmeilensteine auf privatem Link — keine Live-Karten.' },
        { q: 'Wie zahle ich?', a: 'Endkundenpreis 89 $ pro Gepäckstück (bis 20 kg) plus 4 $ je zusätzlichem kg. Karte (CRDB online) oder Mobile Money. Airline-Transferkosten übernimmt GoLyt Finance.' },
        { q: 'Wer erhält das Gepäck?', a: 'Zustellung an das Sansibar-Hotel Ihrer Buchung, mit Identitätsprüfung nach Bedarf.' },
        { q: 'Was tun bei fehlendem Gepäck?', a: 'Nutzen Sie Fundsachen auf dieser Website — auch ohne GoLyt-Reise. Wir öffnen einen CX-Fall und melden uns.' }
      ]
    },
    lostAndFound: {
      title: 'Fundsachen',
      lead: 'Melden Sie fehlendes Gepäck — mit oder ohne GoLyt. Wir öffnen einen CX-Fall und folgen nach.',
      pathLabel: 'Haben Sie GoLyt genutzt?',
      pathGolyt: 'Ich habe GoLyt genutzt',
      pathOther: 'Ich habe GoLyt nicht genutzt',
      golytHint: 'Gepäckcode oder Buchungsnummer helfen dem CX-Team bei der Zuordnung.',
      otherHint: 'Flughafen-Meldung: Flug, Ankunftsdatum und letzter bekannter Ort.',
      fullName: 'Vollständiger Name',
      phone: 'Telefon',
      email: 'E-Mail',
      lastSeen: 'Zuletzt gesehen',
      locations: [
        { value: 'KIA', label: 'KIA / JRO' },
        { value: 'IN_TRANSIT', label: 'Unterwegs' },
        { value: 'ZNZ', label: 'Sansibar (ZNZ)' },
        { value: 'HOTEL', label: 'Hotel' },
        { value: 'OTHER', label: 'Sonstiges' }
      ],
      bagDescription: 'Gepäckbeschreibung',
      bagDescriptionHint: 'Typ, Farbe, Größe, besondere Merkmale',
      photoNote: 'Foto-Hinweis (optional)',
      photoNoteHint: 'Beschreiben Sie ein Foto, das Sie später senden können — Upload folgt später',
      bagCode: 'Gepäckcode',
      bagCodeHint: 'z. B. BG-000123',
      bookingNumber: 'Buchungsnummer',
      bookingNumberHint: 'z. B. BK-…',
      travelDate: 'Reisedatum',
      airlineFlight: 'Airline / Flugnummer',
      airlineFlightHint: 'z. B. KQ 480',
      arrivalDate: 'Ankunftsdatum',
      hotelName: 'Hotel oder Unterkunft',
      hotelNameHint: 'Wo Sie das Gepäck erwartet haben',
      details: 'Weitere Angaben',
      detailsHint: 'Alles, was CX hilft, das Gepäck zu finden',
      consent: 'Ich bin einverstanden, dass GoLyt mich zu dieser Fundsachen-Meldung kontaktiert.',
      consentRequired: 'Bitte Zustimmung bestätigen.',
      submit: 'Meldung absenden',
      sending: 'Wird gesendet…',
      sent: 'Meldung erhalten.',
      successTitle: 'Meldung erhalten',
      successBody: 'Danke. Ihre Fundsachen-Meldung liegt bei GoLyt CX.',
      caseLabel: 'Referenz',
      followUp: 'Ein Mitarbeitender meldet sich mit Ihren Kontaktdaten. Bewahren Sie die Referenz auf.',
      supportCta: 'Support',
      contactCta: 'Kontakt'
    },
    terms: {
      title: 'Nutzungsbedingungen',
      body: [
        'GoLyt bietet versiegelten Gepäcktransfer für Reisende, die Freiheit und Komfort auf dem Korridor JRO → ZNZ wollen.',
        'Buchungen sind bestätigt, wenn Reisedaten akzeptiert und die Zahlung erfolgreich ist.',
        'Verbotene Gegenstände dürfen nicht vorgelegt werden. Mitarbeitende können Gepäck ablehnen.',
        'Hotelzustellung erfordert ggf. Identitätsprüfung passend zur Buchung.',
        'Diese Pilotbedingungen können sich mit dem Ausbau ändern.'
      ]
    },
    privacy: {
      title: 'Datenschutz',
      body: [
        'Wir erheben Identitäts-, Kontakt-, Reise- und Gepäckdaten für Aufsicht und Zustellung.',
        'Track-Links nutzen private Tokens — nicht öffentlich teilen.',
        'Mitarbeiterzugriff ist rollenbasiert. Kundenkonten sind von Ops-Konten getrennt.',
        'Zahlungsdaten werden nach Anbieter- und lokalen Regeln verarbeitet.',
        'Kontaktieren Sie uns für Kontenaktualisierungen im Pilot.'
      ]
    },
    book: {
      title: 'Mit GoLyt buchen',
      lead: 'Gepäcktransfer von der Kilimanjaro-Annahme zu Ihrem Sansibar-Hotel — damit Sie Safari leicht genießen.',
      welcome: 'Sie sind richtig.',
      welcomeBody: 'Online zahlen (89 $/Stück bis 20 kg; 4 $/kg Extra), Gepäck nach Ankunft am JRO abgeben, Safari genießen, fünf Meilensteine verfolgen, Hotelzustellung in Sansibar.',
      corridor: 'JRO → ZNZ Hotelzustellung',
      steps: {
        bags: 'Reise',
        quote: 'Gepäck',
        travel: 'Gast',
        confirm: 'Zahlung',
        done: 'Fertig'
      },
      stepBagsTitle: 'Ihre Reise',
      stepBagsLead: 'Ankunft JRO, Safari leicht, Zustellung an Ihr Sansibar-Hotel. Wie viele Gepäckstücke?',
      stepQuoteTitle: 'Gepäckangebot',
      stepQuoteLead: 'Transparenter Gesamtbetrag vor den Gastdaten.',
      stepTravelTitle: 'Gastdaten',
      stepTravelLead: 'JRO-Ankunft, Weiterreise und Sansibar-Hotel — das Hotel ist das Zustellziel.',
      stepConfirmTitle: 'Zahlung',
      stepConfirmLead: 'Zahlen Sie jetzt die GoLyt-Servicegebühr. Die Airline-Zahlung übernimmt Finance vor dem Abflug.',
      stepDoneTitle: 'Gebucht',
      stepDoneLead: 'Zahlung bestätigt. So geht es auf dem Korridor weiter.',
      product: 'Produkt',
      bags: 'Anzahl Gepäckstücke',
      bagHint: 'Anzahl der Stücke, die Sie am JRO zur separaten Airline-Übergabe lassen.',
      estimatedWeight: 'Geschätztes Gewicht pro Stück (kg)',
      estimatedWeightHint: 'Optional. Für Übergewicht über der Freimenge.',
      estimatedWeightPlaceholder: 'z. B. 23',
      perBag: 'pro Gepäckstück',
      continueQuote: 'Weiter zu Gastdaten',
      quote: 'Angebot holen',
      quoteReady: 'Angebot bereit',
      quoteSummary: 'Angebotsübersicht',
      quoteBase: 'Basis',
      quoteExcess: 'Übergewicht',
      quoteTotalLine: 'Gesamt',
      expires: 'Gültig bis',
      changeSelection: 'Anzahl ändern',
      continueTravel: 'Gepäck bestätigen und zur Zahlung',
      travel: 'Reisedaten',
      arrivalGroup: 'JRO-Ankunft',
      znzGroup: 'Weiter nach Sansibar',
      extrasGroup: 'Optionale Angaben',
      flight: 'Internationaler Ankunftsflug',
      kiaDate: 'JRO-Ankunftsdatum',
      znzDate: 'Ankunft Sansibar',
      znzDeparture: 'Abreise Sansibar',
      bagTravelHint:
        'Gepäck fliegt am Tag nach Ihrer Ankunft in Sansibar, innerhalb von zwei Tagen und vor Ihrer Abreise.',
      stayDatesRequired: 'JRO-Ankunft, Sansibar-Ankunft und -Abreise eingeben.',
      znzBeforeKia: 'Sansibar-Ankunft muss am oder nach dem JRO-Ankunftsdatum liegen.',
      departureTooSoon:
        'Sansibar-Abreise muss mindestens zwei Tage nach der Ankunft liegen, damit Gepäck transferiert werden kann.',
      znzFlight: 'Sansibar-Flug',
      addFlightOption: 'Andere / Flug hinzufügen…',
      addIntlFlight: 'Internationalen Ankunftsflug eingeben (z. B. KQ 480)',
      addZnzFlight: 'Sansibar-Flug eingeben (z. B. PW 714)',
      operator: 'Reiseveranstalter',
      operatorPlaceholder: 'Reiseveranstalter wählen (optional)',
      addOperatorOption: 'Andere / Veranstalter hinzufügen…',
      addOperatorPrompt: 'Namen des Reiseveranstalters eingeben',
      reference: 'Buchungsreferenz',
      hotel: 'Sansibar-Hotel (Zustellziel)',
      hotelRequired: 'Sansibar-Hotel wählen, an das Gepäck geliefert werden muss.',
      addHotelOption: 'Andere / Hotel hinzufügen…',
      addHotelPrompt: 'Namen des Sansibar-Hotels eingeben',
      notes: 'Hinweise für Mitarbeitende',
      back: 'Zurück',
      create: 'Buchung erstellen',
      needAccountTitle: 'Fast geschafft',
      needAccount: 'Anmelden oder kostenloses Konto erstellen, um das Angebot zur Buchung zu machen.',
      signInCta: 'Anmelden und weiter',
      payProvider: 'Zahlungsart',
      mobileMoney: 'Mobile Money',
      card: 'Karte (CRDB)',
      payStub: 'Jetzt zahlen',
      payNote: 'Die meisten zahlen per Karte über CRDB. Das ist die GoLyt-Servicegebühr — die Airline-Zahlung folgt später durch Finance.',
      bookingReady: 'Buchung erstellt',
      bookingReadyBody: 'Reise reserviert. Zahlung abschließen, damit Mitarbeitende am JRO annehmen können.',
      paidReady: 'Zahlung bestätigt',
      nextKia: 'Am JRO Gepäck an GoLyt übergeben. Versiegelung und Finance-Vorbereitung folgen.',
      nextTrack: 'Nach der Annahme erhalten Sie einen privaten Tracking-Link pro Stück.',
      nextHotel: 'Gepäck wird an das Sansibar-Hotel Ihrer Buchung geliefert — nicht am Schalter abgeholt.',
      viewAccount: 'Meine Buchungen',
      goTrack: 'Tracking öffnen',
      bookAnother: 'Weitere Reise buchen',
      quoting: 'Angebot wird erstellt…',
      creating: 'Buchung wird erstellt…',
      paying: 'Zahlung startet…',
      emptyPricing: 'Endkundenpreise noch nicht verfügbar. Bitte später erneut prüfen.',
      retryPricing: 'Erneut versuchen',
      quoteKept: 'Ihr Angebot ist gespeichert. Nach dem Anmelden geht es weiter.',
      resumeTitle: 'Buchung abschließen',
      resumeBody: 'Sie haben ein gespeichertes Angebot. Weiter zu Reisedaten und Buchung.',
      resumeCta: 'Buchung fortsetzen',
      resumeReady: 'Willkommen zurück — Angebot bereit. Reisedaten ergänzen.',
      declarationsTitle: 'Bedingungen & Erklärung',
      termsAccept: 'Ich akzeptiere die GoLyt-Nutzungsbedingungen',
      personalEffects: 'Ich erkläre, dass nur persönliche Gegenstände enthalten sind (keine verbotenen Items)',
      termsRequired: 'Bedingungen akzeptieren, um fortzufahren.',
      personalEffectsRequired: 'Persönliche-Effekten-Erklärung bestätigen.'
    },
    track: {
      title: 'Gepäck-Tracking',
      lead: 'Fünf Statusmeilensteine von der Kilimanjaro-Annahme bis zur Hotelzustellung in Sansibar. Gepäcknummer und Token eingeben.',
      code: 'Gepäcknummer',
      token: 'Tracking-Token',
      submit: 'Gepäck verfolgen',
      updated: 'Zuletzt aktualisiert',
      pickup: 'Hotelzustellung',
      timeline: 'Statuszeitlinie',
      openPage: 'Druckbare Track-Seite öffnen',
      supportCta: 'Hilfe nötig? GoLyt Support kontaktieren',
      itineraryTitle: 'Reiseplan',
      itineraryBody: 'JRO-Ankunft und Hotelzustellung erscheinen, wenn mit der Buchung verknüpft.',
      itineraryStub: 'Reiseplan erscheint, sobald das Gepäck mit einer bezahlten Buchung verknüpft ist.',
      notificationsTitle: 'Benachrichtigungen',
      notificationsBody: 'Statusmeldungen für dieses Gepäck.',
      notificationsStub: 'E-Mail- und SMS-Hinweise sind für gebuchte Reisen aktiv. Prüfen Sie Ihren Posteingang.',
      milestones: [
        'Collected at Kilimanjaro',
        'Departed for Zanzibar',
        'Received in Zanzibar',
        'In Transit to Hotel',
        'Delivered at Hotel'
      ]
    },
    account: {
      title: 'Ihr Konto',
      leadGuest: 'Anmelden, um Buchungen zu verwalten, oder kostenloses Konto vor der Abgabe am JRO erstellen.',
      leadSignedIn: 'Profil und Buchungen — Angebot, zahlen, JRO-Annahme, Safari leicht, Hotelzustellung in Sansibar.',
      signIn: 'Anmelden',
      register: 'Registrieren',
      fullName: 'Vollständiger Name',
      email: 'E-Mail',
      phone: 'Telefon',
      password: 'Passwort',
      showPassword: 'Passwort zeigen',
      hidePassword: 'Passwort verbergen',
      forgotPassword: 'Passwort vergessen',
      forgotEmail: 'E-Mail für Reset',
      forgotHint: 'Wir senden einen kurzen Code an diese Adresse.',
      forgotEmailTitle: 'E-Mail-Reset',
      sendEmailCode: 'E-Mail-Code senden',
      sendingCode: 'Wird gesendet…',
      emailCode: 'E-Mail-Code',
      emailCodePlaceholder: '5-stelliger Code',
      emailCodeHint: 'Code aus der E-Mail eingeben, dann neues Passwort setzen.',
      emailCodeRequired: 'E-Mail-Code eingeben, um fortzufahren.',
      continueToPassword: 'Weiter',
      backToCode: 'Zurück zum E-Mail-Code',
      newPassword: 'Neues Passwort',
      passwordRequirements: 'Passwortanforderungen',
      passwordUpdated: 'Passwort aktualisiert',
      setNewPassword: 'Neues Passwort setzen',
      savingPassword: 'Wird gespeichert…',
      resendEmail: 'E-Mail erneut senden',
      nationality: 'Staatsangehörigkeit',
      passport: 'Passnummer',
      createAccount: 'Konto erstellen',
      signOut: 'Abmelden',
      bookings: 'Meine Buchungen',
      bookingsCount: '{n} Buchungen',
      noBookings: 'Noch keine Buchungen.',
      noBookingsBody: 'Nach Buchung und Zahlung erscheinen Ihre Reisen hier.',
      bookCta: 'Transfer buchen',
      bookAnotherCta: 'Weitere buchen',
      cancel: 'Buchung stornieren',
      cancelling: 'Wird storniert…',
      depart: 'Abflug',
      legKia: 'JRO',
      legZnz: 'ZNZ Ankunft',
      receipt: 'Reisedetails',
      openNext: 'Bezahlt und offen für JRO-Mitarbeitende. Gepäck am Kilimanjaro abgeben — Tracking-Links nach Annahme; Zustellung im Hotel.',
      pendingPay: 'Zahlung ausstehend. Auf Buchen zahlen, damit Mitarbeitende annehmen können.',
      trackCta: 'Gepäck verfolgen',
      status: {
        open: 'Offen',
        pending_payment: 'Zahlung ausstehend',
        cancelled: 'Storniert',
        completed: 'Abgeschlossen',
        closed: 'Geschlossen',
        paid: 'Bezahlt'
      }
    },
    support: {
      title: 'Support',
      lead: 'Schreiben Sie GoLyt zu Buchung, Gepäck oder Zustellung. Angemeldete Reisende erhalten einen privaten Ticket-Thread.',
      needAccountTitle: 'Für Tickets anmelden',
      needAccount: 'Konto erstellen oder anmelden, um ein Support-Ticket zu öffnen und Antworten zu verfolgen.',
      signInCta: 'Zum Konto',
      openTicket: 'Ticket öffnen',
      composeLead: 'Beschreiben Sie Ihr Anliegen. Buchungsnummer angeben, falls vorhanden.',
      sending: 'Wird gesendet…',
      sent: 'Ticket gesendet — wir antworten in diesem Thread.',
      yourTickets: 'Ihre Tickets',
      noTickets: 'Noch keine Tickets.'
    },
    footer: {
      rights: 'GoLyt · Ankunft JRO · Safari leicht · Hotelzustellung in Sansibar',
      ops: 'Mitarbeitende nutzen GoLyt Ops-App und Konsole.',
      discover: 'Entdecken',
      support: 'Support'
    },
    common: {
      select: 'Auswählen…',
      error: 'Etwas ist schiefgelaufen.',
      needQuote: 'Zuerst ein Angebot holen.'
    }
  }

}

export function createI18n(initial = 'en') {
  let lang = initial === 'de' ? 'de' : 'en'
  const listeners = new Set()

  return {
    get lang() {
      return lang
    },
    t() {
      return messages[lang] || messages.en
    },
    setLang(next) {
      lang = next === 'de' ? 'de' : 'en'
      localStorage.setItem('golyt_lang', lang)
      listeners.forEach((fn) => fn(lang))
    },
    toggle() {
      this.setLang(lang === 'en' ? 'de' : 'en')
    },
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    }
  }
}

export function loadSavedLang() {
  const saved = localStorage.getItem('golyt_lang')
  if (saved === 'de') return 'de'
  // Migrate legacy SW preference to EN
  if (saved === 'sw') {
    localStorage.setItem('golyt_lang', 'en')
  }
  return 'en'
}
