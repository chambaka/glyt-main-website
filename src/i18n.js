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
      partner: 'Partners',
      support: 'Support',
      terms: 'Terms',
      privacy: 'Privacy'
    },
    lang: 'DE',
    hero: {
      headline: 'Enjoy the journey. We\'ll handle the luggage.',
      support: 'From safari mornings to Zanzibar beaches — leave bags at Kilimanjaro (JRO), travel light, and follow every custody update until hotel delivery.',
      ctaBook: 'Book Your Transfer',
      ctaTrack: 'Track My Bag',
      ctaGuide: 'Traveller guide',
      priceLine: 'From $89 per bag · Up to 20 kg',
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
          body: 'Tour operators and hotels — sign in to the partner portal.'
        },
        walkIn: {
          title: 'Walk-in',
          body: 'Arriving at KIA without a booking? Start the walk-in flow.'
        }
      }
    },
    journey: {
      title: 'One trip. Two destinations.',
      lead: 'Explore the northern circuit, then unwind on the islands — while GoLyt moves your bags JRO → ZNZ hotel under sealed custody.',
      vs: 'then',
      youKicker: 'Safari',
      youTitle: 'Explore the safari',
      youBody: 'Travel light through the parks. Hand bags to GoLyt at Kilimanjaro (JRO) before your Zanzibar flight.',
      youPath: 'Safari → JRO intake → your Zanzibar flight',
      bagsKicker: 'Zanzibar',
      bagsTitle: 'Unwind in Zanzibar',
      bagsBody: 'Bags transfer separately via the airline and arrive at your hotel — so beach days start unburdened.',
      bagsPath: 'JRO → airline → ZNZ → hotel delivery'
    },
    how: {
      title: 'How it works',
      lead: 'Book online, leave bags at JRO, fly light to Zanzibar, track custody, then receive delivery at your hotel.',
      steps: [
        { title: 'Book & pay', body: 'Choose bags, get a clear quote, share your JRO arrival and Zanzibar hotel, then pay online.' },
        { title: 'Leave bags at JRO', body: 'Officers label, photograph, and seal bags into GoLyt custody at Kilimanjaro (JRO).' },
        { title: 'You fly; we transfer', body: 'You take the passenger flight to Zanzibar. Bags move separately via the airline with verified tracking.' },
        { title: 'Hotel delivery', body: 'When tracking shows ready, bags are delivered to the hotel on your booking.' }
      ],
      guideCta: 'Read the full traveller guide'
    },
    guide: {
      kicker: 'Traveller guide',
      title: 'Book, pay, track to your hotel',
      lead: 'A short walkthrough of the GoLyt website: quote, hotel, online payment, KIA drop-off, and delivery to your Zanzibar hotel.',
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
            'International arrival flight into KIA',
            'Zanzibar hotel name (required for delivery)',
            'Bag count and approximate total weight (excess above 20 kg is charged per kg)',
            'Card (CRDB online) or mobile money to pay online'
          ],
          note: 'The amount you pay online is the GoLyt service fee (retail rate + any excess). Airline transfer paperwork is handled by GoLyt Finance — you do not upload those documents. Business Partners book via the partner portal; walk-ins use the JRO desk.'
        },
        {
          id: 'guide-book',
          title: 'Book and pay on the website',
          lead: 'Bags are accepted at KIA only after payment succeeds.',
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
            'Arriving without a website booking? Officers can help at the KIA desk.',
            'Need help with a bag in transit? Use Support or Contact from your account.'
          ]
        }
      ],
      timelineTitle: 'What Track shows',
      timelineLead: 'Tracking is custody updates — not live GPS.',
      timeline: [
        { label: 'Collected at Kilimanjaro', hint: 'Officers received your bag at KIA' },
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
      title: 'Simple pricing',
      amount: '$89',
      per: 'Per bag',
      allowance: 'Up to 20 kg included',
      excess: 'Excess $4 / kg',
      cta: 'Book Your Transfer'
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
      lead: 'From $89 per bag · up to 20 kg. Excess weight is $4 per kg. Quotes are transparent before you pay.',
      per: 'per bag',
      note: 'Final charge follows your quotation. Card (CRDB) is primary; mobile money is also available.',
      empty: 'Retail pricing is not available yet. Please check back shortly.',
      loading: 'Loading pricing…'
    },
    about: {
      title: 'About GoLyt',
      lead: 'Freedom to explore — GoLyt handles luggage so you can go light from safari to the coast.',
      body: 'GoLyt’s JRO → ZNZ hotel pilot keeps you on the passenger flight and your bags in sealed custody: intake at Kilimanjaro, airline handover, then verified hotel delivery in Zanzibar. Bag tracking gives you a private status timeline — not live GPS. This site is for travellers; officers use the ops app and console.',
      values: [
        { title: 'Travel light', body: 'Freedom and convenience: you fly light while bags move separately under GoLyt custody.' },
        { title: 'Verified tracking', body: 'Follow sealed custody events on a private track link from intake to hotel delivery.' },
        { title: 'Peace of mind', body: 'Clear status timelines and hotel delivery details — no live maps, no GPS.' }
      ]
    },
    contact: {
      title: 'Contact',
      lead: 'Questions about booking, pickup, or a bag in custody.',
      desk: 'Pilot pickup desk',
      place: 'Zanzibar collection point (confirm on your track link)',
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
        { q: 'Do my bags fly with me?', a: 'No. You travel JRO → Zanzibar on the passenger flight. Bags are sealed at Kilimanjaro and transferred separately through the airline under GoLyt custody.' },
        { q: 'Can I track my bags?', a: 'Yes. Use your bag number (and private token when provided) to see the five custody milestones through hotel delivery.' },
        { q: 'Where do bags go?', a: 'JRO intake → sealed custody → airline handover → received in Zanzibar → in transit to hotel → delivered at hotel.' },
        { q: 'Is handling secure?', a: 'Yes. Officers photograph and seal each bag. Prohibited items are refused at intake. Only verified handover completes delivery.' },
        { q: 'Do I need a mobile app?', a: 'No for the pilot. Book and track on this website. Officers use a separate ops app.' },
        { q: 'Is there live GPS tracking?', a: 'No. Tracking is status-based custody events on a private link — not live maps or GPS.' },
        { q: 'How do I pay?', a: 'Pay the GoLyt service fee by card (CRDB Bank online — Visa / Mastercard and other accepted cards) or mobile money. Airline transfer costs are handled by GoLyt Finance.' },
        { q: 'Who receives the bags?', a: 'Delivery is to the Zanzibar hotel on your booking, with identity checks as required by officers.' }
      ]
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
        'We collect identity, contact, travel, and luggage details needed to run custody and collection.',
        'Track links use private tokens — do not share them publicly.',
        'Staff access is role-limited. Customer accounts use separate sign-in from officer accounts.',
        'Payment provider data will be handled under provider and local requirements when payments go live.',
        'Contact us to request account updates during the pilot.'
      ]
    },
    book: {
      title: 'Book with GoLyt',
      lead: 'Airline-style booking for the JRO → ZNZ hotel corridor. Journey, guest details, baggage quote, then payment.',
      welcome: 'You’re in the right place.',
      welcomeBody: 'Pay GoLyt online, hand bags to officers at Kilimanjaro (JRO), travel light to Zanzibar, track custody, and receive delivery at your hotel.',
      corridor: 'JRO → ZNZ hotel',
      steps: {
        bags: 'Journey',
        quote: 'Baggage',
        travel: 'Guest',
        confirm: 'Payment',
        done: 'Done'
      },
      stepBagsTitle: 'Your journey',
      stepBagsLead: 'Kilimanjaro (JRO) to Zanzibar hotel. How many bags will you leave in custody?',
      stepQuoteTitle: 'Baggage quote',
      stepQuoteLead: 'Transparent total for your bags before guest details.',
      stepTravelTitle: 'Guest details',
      stepTravelLead: 'Your JRO arrival, Zanzibar flight, and hotel — you travel light; bags finish at your hotel.',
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
      hotel: 'Zanzibar hotel',
      hotelRequired: 'Choose your Zanzibar hotel — bags are delivered there.',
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
      nextKia: 'At JRO, hand your bags to a GoLyt officer. They will seal them and prepare the Finance shipment.',
      nextTrack: 'After intake you receive a private tracking link for each bag.',
      nextHotel: 'In Zanzibar, bags are delivered to the hotel on your booking — not a pickup desk.',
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
      lead: 'Follow sealed custody updates for bags transferring JRO → ZNZ hotel. Enter your bag number (and token from your GoLyt message or officer).',
      code: 'Bag number',
      token: 'Tracking token',
      submit: 'Track My Bag',
      updated: 'Last updated',
      pickup: 'Delivery',
      timeline: 'Custody timeline',
      openPage: 'Open printable track page',
      supportCta: 'Need assistance? Contact GoLyt support',
      itineraryTitle: 'Itinerary',
      itineraryBody: 'Flight and hotel details appear here when linked to your booking.',
      itineraryStub: 'Itinerary details will show once your bag is linked to a paid booking.',
      notificationsTitle: 'Notifications',
      notificationsBody: 'Custody alerts for this bag.',
      notificationsStub: 'Email and SMS alerts are enabled for booked trips. Check your inbox for custody updates.',
      milestones: [
        'Dropped at Kilimanjaro (JRO)',
        'Departed JRO → ZNZ',
        'Received in Zanzibar',
        'In transit to hotel',
        'Delivered at hotel'
      ]
    },
    account: {
      title: 'Your account',
      leadGuest: 'Sign in to manage bookings, or create a free account before you leave bags at KIA.',
      leadSignedIn: 'Your profile and corridor bookings — quote, pay, KIA intake, then hotel delivery in Zanzibar.',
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
      openNext: 'Paid and open for KIA officers. Hand bags at Kilimanjaro — tracking links arrive after intake; delivery is to your hotel.',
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
      lead: 'Message GoLyt about a booking, bag, or collection. Signed-in travellers get a private ticket thread.',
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
      rights: 'GoLyt · Go light. Explore more. · JRO → ZNZ hotel',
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
      partner: 'Partner',
      support: 'Support',
      terms: 'AGB',
      privacy: 'Datenschutz'
    },
    lang: 'EN',
    hero: {
      headline: 'Genießen Sie die Reise. Wir kümmern uns ums Gepäck.',
      support: 'Von der Safari bis zum Strand — Gepäck am Kilimanjaro (JRO) abgeben, leicht weiterfliegen und jede Statusmeldung bis zur Hotelzustellung verfolgen.',
      ctaBook: 'Transfer buchen',
      ctaTrack: 'Gepäck verfolgen',
      ctaGuide: 'Reiseführer',
      priceLine: 'Ab 89 $ pro Gepäckstück · Bis 20 kg',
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
          body: 'Reiseveranstalter und Hotels — im Partnerportal anmelden.'
        },
        walkIn: {
          title: 'Vor Ort',
          body: 'Ohne Buchung am JRO angekommen? Walk-in starten.'
        }
      }
    },
    journey: {
      title: 'Eine Reise. Zwei Ziele.',
      lead: 'Safari im Norden, dann Entspannung auf den Inseln — GoLyt bringt Ihr Gepäck JRO → ZNZ Hotel unter versiegelter Aufsicht.',
      vs: 'dann',
      youKicker: 'Safari',
      youTitle: 'Safari entdecken',
      youBody: 'Leicht durch die Parks reisen. Gepäck vor dem Flug nach Sansibar am Kilimanjaro (JRO) bei GoLyt abgeben.',
      youPath: 'Safari → JRO Annahme → Ihr Sansibar-Flug',
      bagsKicker: 'Sansibar',
      bagsTitle: 'In Sansibar entspannen',
      bagsBody: 'Gepäck fliegt separat mit der Airline und kommt im Hotel an — Strandtage ohne Ballast.',
      bagsPath: 'JRO → Airline → ZNZ → Hotelzustellung'
    },
    how: {
      title: 'So funktioniert’s',
      lead: 'Online buchen, Gepäck am JRO abgeben, leicht nach Sansibar fliegen, Status verfolgen, Zustellung im Hotel.',
      steps: [
        { title: 'Buchen & zahlen', body: 'Gepäck wählen, klares Angebot erhalten, JRO-Ankunft und Hotel angeben, online bezahlen.' },
        { title: 'Gepäck am JRO abgeben', body: 'Mitarbeitende kennzeichnen, fotografieren und versiegeln Ihr Gepäck am Kilimanjaro (JRO).' },
        { title: 'Sie fliegen; wir transferieren', body: 'Sie fliegen als Passagier nach Sansibar. Das Gepäck reist separat mit verifizierter Verfolgung.' },
        { title: 'Hotelzustellung', body: 'Sobald der Status bereit ist, wird das Gepäck an Ihr gebuchtes Hotel geliefert.' }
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
        { label: 'Am Kilimanjaro (JRO) abgegeben', hint: 'Mitarbeitende haben Ihr Gepäck am JRO angenommen' },
        { label: 'Nach Sansibar abgeflogen', hint: 'Abflug bestätigt' },
        { label: 'In Sansibar empfangen', hint: 'Von Sansibar-Team empfangen' },
        { label: 'Unterwegs zum Hotel', hint: 'Auf dem Weg zu Ihrem Hotel' },
        { label: 'Im Hotel zugestellt', hint: 'Verifizierte Übergabe im gebuchten Hotel' }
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
      title: 'Einfache Preise',
      amount: '89 $',
      per: 'Pro Gepäckstück',
      allowance: 'Bis 20 kg inklusive',
      excess: 'Übergewicht 4 $ / kg',
      cta: 'Transfer buchen'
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
      lead: 'Ab 89 $ pro Gepäckstück · bis 20 kg. Übergewicht 4 $ pro kg. Transparente Angebote vor der Zahlung.',
      per: 'pro Gepäckstück',
      note: 'Endbetrag folgt Ihrem Angebot. Karte (CRDB) ist primär; Mobile Money ist möglich.',
      empty: 'Endkundenpreise sind noch nicht verfügbar. Bitte später erneut prüfen.',
      loading: 'Preise werden geladen…'
    },
    about: {
      title: 'Über GoLyt',
      lead: 'Freiheit zum Entdecken — GoLyt kümmert sich ums Gepäck, damit Sie von der Safari an die Küste leicht reisen.',
      body: 'Der GoLyt-Pilot JRO → ZNZ Hotel hält Sie im Passagierflug und Ihr Gepäck unter versiegelter Aufsicht: Annahme am Kilimanjaro, Airline-Übergabe, dann verifizierte Hotelzustellung in Sansibar. Tracking ist eine private Statuszeitlinie — kein Live-GPS.',
      values: [
        { title: 'Leicht reisen', body: 'Freiheit und Komfort: Sie fliegen leicht, während Gepäck separat unter GoLyt-Aufsicht reist.' },
        { title: 'Verifizierte Verfolgung', body: 'Versiegelte Statusereignisse auf privatem Link von der Annahme bis zur Hotelzustellung.' },
        { title: 'Ruhe im Kopf', body: 'Klare Statuszeitlinien und Hoteldetails — keine Live-Karten, kein GPS.' }
      ]
    },
    contact: {
      title: 'Kontakt',
      lead: 'Fragen zu Buchung, Abholung oder Gepäck unterwegs.',
      desk: 'Pilot-Schalter',
      place: 'Zustellung Sansibar (Details auf Ihrem Track-Link)',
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
        { q: 'Fliegt mein Gepäck mit mir?', a: 'Nein. Sie fliegen JRO → Sansibar als Passagier. Gepäck wird am Kilimanjaro versiegelt und separat mit der Airline unter GoLyt-Aufsicht transferiert.' },
        { q: 'Kann ich mein Gepäck verfolgen?', a: 'Ja. Mit Gepäcknummer (und Token) sehen Sie die fünf Statusmeilensteine bis zur Hotelzustellung.' },
        { q: 'Wohin geht das Gepäck?', a: 'JRO-Annahme → versiegelt → Airline → Empfang Sansibar → unterwegs zum Hotel → zugestellt.' },
        { q: 'Ist die Handhabung sicher?', a: 'Ja. Jedes Stück wird fotografiert und versiegelt. Verbotene Gegenstände werden abgelehnt. Nur verifizierte Übergabe schließt ab.' },
        { q: 'Brauche ich eine App?', a: 'Nein im Pilot. Buchen und tracken auf dieser Website. Mitarbeitende nutzen eine eigene Ops-App.' },
        { q: 'Gibt es Live-GPS?', a: 'Nein. Tracking sind Statusereignisse auf privatem Link — keine Live-Karten.' },
        { q: 'Wie zahle ich?', a: 'GoLyt-Servicegebühr per Karte (CRDB online) oder Mobile Money. Airline-Transferkosten übernimmt GoLyt Finance.' },
        { q: 'Wer erhält das Gepäck?', a: 'Zustellung an das Sansibar-Hotel Ihrer Buchung, mit Identitätsprüfung nach Bedarf.' }
      ]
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
      lead: 'Buchung im Airline-Stil für den Korridor JRO → ZNZ Hotel. Reise, Gast, Gepäckangebot, dann Zahlung.',
      welcome: 'Sie sind richtig.',
      welcomeBody: 'Online zahlen, Gepäck am Kilimanjaro (JRO) abgeben, leicht nach Sansibar, Status verfolgen, Zustellung im Hotel.',
      corridor: 'JRO → ZNZ Hotel',
      steps: {
        bags: 'Reise',
        quote: 'Gepäck',
        travel: 'Gast',
        confirm: 'Zahlung',
        done: 'Fertig'
      },
      stepBagsTitle: 'Ihre Reise',
      stepBagsLead: 'Kilimanjaro (JRO) zum Sansibar-Hotel. Wie viele Gepäckstücke geben Sie ab?',
      stepQuoteTitle: 'Gepäckangebot',
      stepQuoteLead: 'Transparenter Gesamtbetrag vor den Gastdaten.',
      stepTravelTitle: 'Gastdaten',
      stepTravelLead: 'JRO-Ankunft, Sansibar-Flug und Hotel — Sie reisen leicht; Gepäck endet im Hotel.',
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
      hotel: 'Sansibar-Hotel',
      hotelRequired: 'Sansibar-Hotel wählen — dorthin wird zugestellt.',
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
      nextHotel: 'In Sansibar wird an das Hotel Ihrer Buchung geliefert — kein Abholschalter.',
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
      lead: 'Versiegelte Statusupdates für Gepäck JRO → ZNZ Hotel. Gepäcknummer (und Token aus Nachricht oder von Mitarbeitenden) eingeben.',
      code: 'Gepäcknummer',
      token: 'Tracking-Token',
      submit: 'Gepäck verfolgen',
      updated: 'Zuletzt aktualisiert',
      pickup: 'Zustellung',
      timeline: 'Statuszeitlinie',
      openPage: 'Druckbare Track-Seite öffnen',
      supportCta: 'Hilfe nötig? GoLyt Support kontaktieren',
      itineraryTitle: 'Reiseplan',
      itineraryBody: 'Flug- und Hoteldaten erscheinen hier, wenn mit der Buchung verknüpft.',
      itineraryStub: 'Reiseplan erscheint, sobald das Gepäck mit einer bezahlten Buchung verknüpft ist.',
      notificationsTitle: 'Benachrichtigungen',
      notificationsBody: 'Statusmeldungen für dieses Gepäck.',
      notificationsStub: 'E-Mail- und SMS-Hinweise sind für gebuchte Reisen aktiv. Prüfen Sie Ihren Posteingang.',
      milestones: [
        'Am Kilimanjaro (JRO) abgegeben',
        'Abflug JRO → ZNZ',
        'In Sansibar empfangen',
        'Unterwegs zum Hotel',
        'Im Hotel zugestellt'
      ]
    },
    account: {
      title: 'Ihr Konto',
      leadGuest: 'Anmelden, um Buchungen zu verwalten, oder kostenloses Konto vor der Abgabe am JRO erstellen.',
      leadSignedIn: 'Profil und Korridor-Buchungen — Angebot, zahlen, JRO-Annahme, Hotelzustellung in Sansibar.',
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
      rights: 'GoLyt · Leicht reisen. Mehr entdecken. · JRO → ZNZ Hotel',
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
