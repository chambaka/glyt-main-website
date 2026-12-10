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
      about: 'About GoLyt',
      contact: 'Contact',
      faq: 'Safety & FAQs',
      book: 'Book Bag Transfer',
      bookShort: 'Book',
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
      kicker: 'GO LIGHT. EXPLORE MORE.',
      headline: 'Enjoy your safari. Your bag is on its way.',
      support:
        'We collect your luggage at Kilimanjaro Airport (JRO) and arrange its transfer to Zanzibar, so you can travel light.',
      ctaBook: 'Book Your Transfer',
      ctaTrack: 'Track My Bag',
      priceLine: '$89 per bag · up to 20 kg · $4 per extra kg.'
    },
    how: {
      kicker: 'How it works',
      title: 'Safari first. Your bag meets you at your Zanzibar hotel.',
      lead: 'Enjoy your safari luggage-free while we transfer your bags under sealed custody.',
      steps: [
        {
          title: 'Book & pay',
          body: 'Book online or via your travel agent ($89 per bag up to 20 kg; $4 per extra kg).'
        },
        {
          title: 'Hand over at JRO',
          body: 'Drop your bag with GoLyt staff at Kilimanjaro Airport to be tagged, photographed, and sealed.'
        },
        {
          title: 'Travel light on safari',
          body: 'Enjoy your safari adventures while we fly your bag safely to Zanzibar.'
        },
        {
          title: 'Hotel delivery',
          body: 'We deliver your bag straight to your Zanzibar hotel with live tracking updates along the way.'
        }
      ],
      statuses: [
        'Collected at JRO',
        'Departed JRO → ZNZ',
        'Received in Zanzibar',
        'In transit to hotel',
        'Delivered at hotel'
      ],
      guideCta: 'Read the full traveller guide'
    },
    journey: {
      title: 'Safari first. Your bag meets you at your Zanzibar hotel.',
      lead: 'Enjoy your safari luggage-free while we transfer your bags under sealed custody.',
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
    guide: {
      kicker: 'Traveller guide',
      title: 'Book, hand over at JRO, track to your hotel',
      lead:
        'Book Bag Transfer online or via your travel agent, drop bags at JRO after arrival, safari travel-light, and track delivery to your Zanzibar hotel with your bag number and access code.',
      tocLabel: 'Jump to section',
      ctaBook: 'Book Bag Transfer',
      ctaTrack: 'Track My Bag',
      ctaFaq: 'View all FAQs',
      toc: [
        { id: 'guide-need', n: '01', label: 'What you need' },
        { id: 'guide-book', n: '02', label: 'Book and pay' },
        { id: 'guide-kia', n: '03', label: 'Hand over at JRO' },
        { id: 'track-timeline', n: '04', label: 'Tracking updates' },
        { id: 'guide-tips', n: '05', label: 'Tips & support' }
      ],
      flow: [
        { title: 'Book & pay', body: '$89 / bag · up to 20 kg' },
        { title: 'Hand over', body: 'Tagged, photographed, sealed' },
        { title: 'Safari light', body: 'We fly your bag to ZNZ' },
        { title: 'Track', body: 'Five live updates' },
        { title: 'Hotel', body: 'Delivered to your hotel' }
      ],
      sections: [
        {
          id: 'guide-need',
          title: 'What you need',
          lead: 'Have these ready before you open Book Bag Transfer.',
          bullets: [
            'Email and mobile number',
            'Passport details for your account (required when the booking flow asks you to sign in)',
            'International arrival flight into Kilimanjaro Airport (JRO)',
            'Zanzibar hotel name (required for delivery)',
            'Bag count and approximate weight (excess above 20 kg is $4 per kg)',
            'Card (CRDB online) or mobile money to pay online'
          ],
          note: 'The amount you pay online is the GoLyt service fee ($89 per bag up to 20 kg + any excess). Airline transfer paperwork is handled by GoLyt Finance. Business Partners book via the Partner Portal; walk-ins use the JRO desk.'
        },
        {
          id: 'guide-book',
          title: 'Book and pay on the website',
          lead: 'Bags are accepted at JRO only after payment succeeds.',
          steps: [
            'Open Book Bag Transfer from the header or home hero.',
            'Enter bag count and optional estimated weight, then get a quote (valid 48 hours). Excess above 20 kg uses the published per-kg rate.',
            'Sign in or create an account when the booking flow requires it.',
            'Enter travel details and your Zanzibar hotel.',
            'Confirm the booking — status stays awaiting payment until you pay.',
            'Pay by card (CRDB online) or mobile money. When payment succeeds, the booking opens for officers.',
            'Save your booking number and any confirmation email.'
          ],
          note: 'Unpaid bookings cannot have bags registered. Finish Pay from Book or later from Account. Extra bags or overweight at JRO may require an intake top-up before officers can receive bags.'
        },
        {
          id: 'guide-kia',
          title: 'Hand over at JRO',
          lead: 'Bring bags to GoLyt staff at Kilimanjaro Airport with ID that matches your booking.',
          bullets: [
            'Booking number (from confirmation email or Account)',
            'Passport / ID',
            'Bags and any airline tags still attached'
          ],
          note: 'Staff record, label, photograph, and seal each bag into GoLyt custody, then issue your bag number and access code for Track My Bag.'
        },
        {
          id: 'guide-tips',
          title: 'Tips & support',
          lead: 'Small habits that keep the trip smooth.',
          bullets: [
            'Keep your bag number and access code private — you do not need an account to track.',
            'If a quote expires, request a new one on Book Bag Transfer.',
            'Arriving without a website booking? Staff can help with walk-in at the JRO desk.',
            'Need help? Use Support (no account required) or Lost & Found. Chat on WhatsApp is also available from Support and the footer.'
          ]
        }
      ],
      timelineTitle: 'What Track My Bag shows',
      timelineLead: 'Enter your bag number and access code. Tracking is five custody updates — not live GPS.',
      timeline: [
        { label: 'Collected at JRO', hint: 'GoLyt received your bag at Kilimanjaro Airport' },
        { label: 'Departed JRO → ZNZ', hint: 'Flight departure confirmed toward Zanzibar' },
        { label: 'Received in Zanzibar', hint: 'Received by Zanzibar officers' },
        { label: 'In transit to hotel', hint: 'On the way to the hotel in your booking' },
        { label: 'Delivered at hotel', hint: 'Verified handover at your Zanzibar hotel' }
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
      per: 'PER BAG · UP TO 20 KG',
      excess: '$4 per extra kg',
      cta: 'Book Your Transfer',
      includes: [
        'Collection at Kilimanjaro Airport',
        'Air transfer to Zanzibar',
        'Hotel delivery',
        'Five live tracking updates'
      ]
    },
    homePartners: {
      kicker: 'GOLYT BUSINESS PARTNERS',
      title: 'Built for better travel partnerships.',
      lead:
        'Offer your customers a smoother luggage-transfer experience, while giving your team the tools and support to manage bookings, tracking and performance.',
      benefits: [
        'Dedicated dashboard',
        'Preferential commercial terms',
        'Performance reporting',
        'Individual and group bookings',
        'Verified tracking'
      ],
      ctaJoin: 'Become a Business Partner',
      ctaLogin: 'Existing Partner Login',
      enquiryTitle: 'Become a Business Partner',
      enquiryLead: 'Share a few details and the GoLyt team will follow up after review.',
      fields: {
        businessName: 'Business name',
        contactPerson: 'Contact person',
        email: 'Business email',
        phone: 'Phone / WhatsApp',
        message: 'Message (optional)'
      },
      submit: 'Submit enquiry',
      sending: 'Sending…',
      sent: 'Thanks — the GoLyt team will follow up. Dashboard access is provided after partner approval.'
    },
    homeFaq: {
      title: 'Frequently asked questions',
      lead: 'Quick answers about luggage, tracking and hotel delivery.',
      more: 'View all FAQs',
      items: [
        {
          q: 'Do I need to take my Zanzibar bag on safari?',
          a: 'No. Hand it to GoLyt staff at JRO, and GoLyt will transfer it by air to your Zanzibar hotel.'
        },
        {
          q: 'What does the service cost?',
          a: '$89 per bag up to 20 kg; $4 per additional kg.'
        },
        {
          q: 'How do I track my bag?',
          a: 'Enter your tracking number and access code on the Track My Bag page to see the five live updates.'
        },
        {
          q: 'Will my bag be delivered to my hotel?',
          a: 'Yes. GoLyt delivers it to the Zanzibar hotel in your booking; you don’t need to collect it from a desk.'
        }
      ]
    },
    whatsapp: {
      label: 'Chat on WhatsApp',
      href: 'https://wa.me/255777000111',
      message: 'Hello GoLyt — I have a question about luggage transfer to my Zanzibar hotel.'
    },
    homeTrack: {
      title: 'Track your bag',
      lead: 'Enter your tracking number and access code to see the latest updates.',
      placeholder: 'e.g., BG-000123',
      cta: 'Track My Bag'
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
      title: 'Frequently asked questions',
      lead: 'Answers about booking, airport handover, tracking, delivery, and safety.',
      sections: [
        {
          id: 'booking',
          title: 'Booking and pricing',
          items: [
            {
              q: 'What does GoLyt do?',
              a: 'GoLyt transfers your Zanzibar-bound bags from its JRO Airport intake point to the Zanzibar hotel in your booking, so you can travel luggage-free during your safari.'
            },
            {
              q: 'Can I book online or through a travel agent?',
              a: 'Yes. Book directly online or arrange your booking through your travel agent.'
            },
            {
              q: 'What information do I need to provide?',
              a: 'Provide your bag details, JRO arrival details, and Zanzibar hotel information, then complete payment.'
            },
            {
              q: 'Can I send more than one bag?',
              a: 'Yes. Select the number of bags when booking. The price applies per bag.'
            },
            {
              q: 'How much does the service cost?',
              a: 'The price is $89 per bag up to 20 kg, plus $4 per additional kg.'
            },
            {
              q: 'What if my bag weighs more than 20 kg?',
              a: 'Each kilogram above 20 kg costs an additional $4.'
            }
          ]
        },
        {
          id: 'handover',
          title: 'Airport handover and transfer',
          items: [
            {
              q: 'Where do I hand over my bag?',
              a: 'Hand it over at GoLyt’s intake point at Kilimanjaro Airport (JRO).'
            },
            {
              q: 'What happens when I hand over my bag?',
              a: 'GoLyt staff record, label, photograph, and seal the bag into GoLyt custody.'
            },
            {
              q: 'How is my bag transferred to Zanzibar?',
              a: 'Your bag is transferred by air under sealed custody toward your Zanzibar hotel.'
            }
          ]
        },
        {
          id: 'tracking',
          title: 'Tracking and delivery',
          items: [
            {
              q: 'How do I track my bag?',
              a: 'Enter your tracking number and access code that was issued to you by our JRO Agent on the Track My Bag page. You don’t need an account.'
            },
            {
              q: 'What are the five tracking updates?',
              a: 'Collected at JRO Airport → Departed JRO → ZNZ → Received in Zanzibar → In transit to your hotel → Delivered at your hotel.'
            },
            {
              q: 'Where will my bag be delivered?',
              a: 'GoLyt delivers it to the Zanzibar hotel provided in your booking.'
            },
            {
              q: 'Do I need to collect my bag from a desk?',
              a: 'No. GoLyt delivers the bag to your hotel; there is no separate collection desk.'
            }
          ]
        },
        {
          id: 'safety',
          title: 'Safety',
          items: [
            {
              q: 'Is handling secure?',
              a: 'Yes. Officers photograph and seal each bag. Prohibited items are refused at intake. Verified hotel handover completes delivery.'
            },
            {
              q: 'Is there live GPS tracking?',
              a: 'No. Tracking is five status-based custody milestones — not live maps or GPS.'
            },
            {
              q: 'What if a bag is missing?',
              a: 'Use Lost & Found on this website — whether or not you travelled with GoLyt. We open a CX case and follow up.'
            }
          ]
        }
      ]
    },
    lostAndFound: {
      title: 'Lost & Found',
      lead: 'Report a missing bag — whether you used GoLyt or not. We open a CX case and follow up.',
      formHint: 'Fill in what you know. Bag code or booking number helps if you used GoLyt; flight and hotel help if you did not.',
      optionalRefs: 'Optional trip details',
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
      bagCode: 'Bag code (optional)',
      bagCodeHint: 'e.g. BG-000123',
      bookingNumber: 'Booking number (optional)',
      bookingNumberHint: 'e.g. BK-…',
      travelDate: 'Travel date (optional)',
      airlineFlight: 'Airline / flight (optional)',
      airlineFlightHint: 'e.g. KQ 480',
      arrivalDate: 'Arrival date (optional)',
      hotelName: 'Hotel or stay (optional)',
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
        'Bag numbers and access codes are private — do not share them publicly.',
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
      title: 'Track your bag',
      lead: 'Enter your bag number and access code to see your bag’s latest update.',
      code: 'Bag number',
      codePlaceholder: 'e.g., BG-000123',
      token: 'Access code',
      tokenPlaceholder: 'Enter your access code',
      submit: 'Track My Bag',
      journeyTitle: 'Your bag’s journey',
      updated: 'Last updated',
      statusLabel: 'Current status',
      pickup: 'Hotel delivery',
      timeline: 'Custody timeline',
      supportCta: 'Contact GoLyt support',
      missingFields: 'Enter both bag number and access code.',
      milestones: [
        'Collected at JRO',
        'Departed JRO → ZNZ',
        'Received in Zanzibar',
        'In transit to hotel',
        'Delivered at hotel'
      ]
    },
    partnerAccess: {
      kicker: 'BUSINESS PARTNERS',
      title: 'Business Partner Dashboard',
      lead: 'Access your GoLyt partner dashboard to manage bookings, track luggage, and view performance.',
      tabNew: 'New Partner',
      tabLogin: 'Partner Login',
      note: 'For approved GoLyt business partners.',
      businessName: 'Business name',
      primaryContact: 'Primary contact',
      email: 'Email',
      phone: 'Phone / WhatsApp',
      phonePlaceholder: '712 345 678',
      website: 'Website',
      websitePlaceholder: 'www.company.com',
      password: 'Password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      signIn: 'Sign in',
      forgot: 'Forgot password?',
      submitApplication: 'Submit Partner Application',
      submitting: 'Please wait…',
      validationTitle: 'Check your details',
      missingBusinessName: 'Please enter your business name.',
      missingContact: 'Please enter the primary contact person.',
      missingEmail: 'Please enter a business email address.',
      invalidEmail: 'Please enter a valid email address (for example name@company.com).',
      missingPhone: 'Please enter your phone number after the country code.',
      invalidPhone:
        'Please enter a valid local phone number after the locked country code (example: 777 000 111 with +255).',
      missingWebsite: 'Please enter your business website after https://.',
      invalidWebsite:
        'Please enter a valid website host (for example www.company.com).',
      missingPassword: 'Please create a password for your partner account.',
      weakPassword: 'Please choose a stronger password that meets the requirements.',
      missingLoginEmail: 'Please enter your partner email to sign in.',
      missingLoginPassword: 'Please enter your password to sign in.'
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
      title: 'How can we help?',
      lead: 'Get help with your booking, bag tracking, or hotel delivery.',
      bookingTitle: 'Booking & bag support',
      bookingBody:
        'Contact GoLyt about a booking, a bag in custody, or hotel delivery. Include your booking reference or bag number so we can identify your trip.',
      bookingCta: 'Contact GoLyt Support',
      lostTitle: 'Lost & Found',
      lostBody:
        'Left an item behind or found something? Tell us what it is, where it was last seen, and how we can contact you.',
      lostCta: 'Report a Lost or Found Item',
      lostNote: 'For a GoLyt bag that is delayed or missing during transfer, contact Booking & Bag Support.',
      whatsapp: 'Chat with us on WhatsApp',
      formTitle: 'Contact GoLyt Support',
      formLead: 'Describe what you need help with. Include your booking number or bag number if you have one.',
      name: 'Your name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Message ready — your email app will open so you can send it to GoLyt.',
      closeForm: 'Back'
    },
    footer: {
      rights: 'Luggage collected at JRO and delivered to your Zanzibar hotel.',
      explore: 'Explore',
      support: 'Support',
      partners: 'Business Partners',
      links: {
        how: 'How it works',
        about: 'About GoLyt',
        trackMyBag: 'Track My Bag',
        faq: 'Safety & FAQs',
        lostAndFound: 'Lost & Found',
        contact: 'Contact',
        businessPartners: 'Business Partners',
        partnerLogin: 'Partner Dashboard Login'
      }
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
      book: 'Gepäcktransfer buchen',
      bookShort: 'Buchen',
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
      kicker: 'GO LIGHT. EXPLORE MORE.',
      headline: 'Genießen Sie Ihre Safari. Ihr Gepäck ist unterwegs.',
      support:
        'Wir nehmen Ihr Gepäck am Kilimanjaro Airport (JRO) entgegen und organisieren den Transfer nach Sansibar — damit Sie leicht reisen.',
      ctaBook: 'Transfer buchen',
      ctaTrack: 'Gepäck verfolgen',
      priceLine: '89 $ pro Gepäckstück · bis 20 kg · 4 $ je Extra-kg.'
    },
    how: {
      kicker: 'So funktioniert’s',
      title: 'Zuerst Safari. Ihr Gepäck trifft Sie im Sansibar-Hotel.',
      lead: 'Genießen Sie Ihre Safari ohne Gepäck, während wir Ihre Taschen versiegelt transferieren.',
      steps: [
        {
          title: 'Buchen & zahlen',
          body: 'Online oder über Ihren Reiseveranstalter buchen (89 $ pro Gepäckstück bis 20 kg; 4 $ je Extra-kg).'
        },
        {
          title: 'Abgabe am JRO',
          body: 'Geben Sie Ihr Gepäck bei GoLyt-Mitarbeitenden am Kilimanjaro Airport ab — kennzeichnen, fotografieren, versiegeln.'
        },
        {
          title: 'Safari leicht genießen',
          body: 'Genießen Sie Ihre Safari, während wir Ihr Gepäck sicher nach Sansibar fliegen.'
        },
        {
          title: 'Hotelzustellung',
          body: 'Wir liefern Ihr Gepäck direkt an Ihr Sansibar-Hotel — mit Live-Tracking unterwegs.'
        }
      ],
      statuses: [
        'Am JRO entgegengenommen',
        'JRO → ZNZ abgefahren',
        'In Sansibar angekommen',
        'Unterwegs zum Hotel',
        'Am Hotel zugestellt'
      ],
      guideCta: 'Vollständigen Reiseführer lesen'
    },
    journey: {
      title: 'Zuerst Safari. Ihr Gepäck trifft Sie im Sansibar-Hotel.',
      lead: 'Genießen Sie Ihre Safari ohne Gepäck, während wir Ihre Taschen versiegelt transferieren.',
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
    guide: {
      kicker: 'Reiseführer',
      title: 'Buchen, am JRO abgeben, bis zum Hotel verfolgen',
      lead:
        'Gepäcktransfer online oder über Ihren Reiseveranstalter buchen, Gepäck nach der Ankunft am JRO abgeben, Safari leicht genießen und die Zustellung an Ihr Sansibar-Hotel mit Gepäcknummer und Zugangscode verfolgen.',
      tocLabel: 'Zum Abschnitt',
      ctaBook: 'Gepäcktransfer buchen',
      ctaTrack: 'Gepäck verfolgen',
      ctaFaq: 'Alle FAQ ansehen',
      toc: [
        { id: 'guide-need', n: '01', label: 'Was Sie brauchen' },
        { id: 'guide-book', n: '02', label: 'Buchen und zahlen' },
        { id: 'guide-kia', n: '03', label: 'Übergabe am JRO' },
        { id: 'track-timeline', n: '04', label: 'Tracking-Updates' },
        { id: 'guide-tips', n: '05', label: 'Tipps & Support' }
      ],
      flow: [
        { title: 'Buchen & zahlen', body: '89 $ / Stück · bis 20 kg' },
        { title: 'Abgeben', body: 'Kennzeichnen, fotografieren, versiegeln' },
        { title: 'Safari leicht', body: 'Wir fliegen Ihr Gepäck nach ZNZ' },
        { title: 'Track', body: 'Fünf Live-Updates' },
        { title: 'Hotel', body: 'Zustellung an Ihr Hotel' }
      ],
      sections: [
        {
          id: 'guide-need',
          title: 'Was Sie brauchen',
          lead: 'Bereithalten, bevor Sie „Gepäcktransfer buchen“ öffnen.',
          bullets: [
            'E-Mail und Mobilnummer',
            'Passdaten für Ihr Konto (wenn der Buchungsflow eine Anmeldung verlangt)',
            'Internationaler Ankunftsflug zum Kilimanjaro Airport (JRO)',
            'Name des Sansibar-Hotels (für die Zustellung erforderlich)',
            'Anzahl Gepäckstücke und ungefähres Gewicht (über 20 kg: 4 $ je kg)',
            'Karte (CRDB online) oder Mobile Money zur Online-Zahlung'
          ],
          note: 'Der Online-Betrag ist die GoLyt-Servicegebühr (89 $ pro Stück bis 20 kg + Überschreitung). Airline-Papiere erledigt GoLyt Finance. Geschäftspartner buchen im Partnerportal; Walk-ins am JRO-Schalter.'
        },
        {
          id: 'guide-book',
          title: 'Auf der Website buchen und zahlen',
          lead: 'Gepäck wird am JRO erst nach erfolgreicher Zahlung angenommen.',
          steps: [
            'Gepäcktransfer buchen über Header oder Startseite öffnen.',
            'Gepäckanzahl und optional Gewicht eingeben, Angebot holen (48 Stunden gültig).',
            'Anmelden oder Konto erstellen, wenn der Buchungsflow es verlangt.',
            'Reisedaten und Sansibar-Hotel eingeben.',
            'Buchung bestätigen — Status bleibt zahlungspflichtig, bis Sie zahlen.',
            'Mit Karte (CRDB) oder Mobile Money zahlen. Nach Erfolg ist die Buchung für Mitarbeitende offen.',
            'Buchungsnummer und Bestätigungsmail speichern.'
          ],
          note: 'Unbezahlte Buchungen können kein Gepäck registrieren. Extra-Gepäck oder Übergewicht am JRO kann eine Nachzahlung erfordern.'
        },
        {
          id: 'guide-kia',
          title: 'Übergabe am JRO',
          lead: 'Bringen Sie Gepäck zu GoLyt-Mitarbeitenden am Kilimanjaro Airport mit Ausweis passend zur Buchung.',
          bullets: [
            'Buchungsnummer (Bestätigungsmail oder Konto)',
            'Pass / Ausweis',
            'Gepäck und ggf. Airline-Anhänger'
          ],
          note: 'Mitarbeitende erfassen, kennzeichnen, fotografieren und versiegeln jedes Stück und geben Ihnen Gepäcknummer sowie Zugangscode für „Gepäck verfolgen“.'
        },
        {
          id: 'guide-tips',
          title: 'Tipps & Support',
          lead: 'Kleine Gewohnheiten für eine ruhige Reise.',
          bullets: [
            'Gepäcknummer und Zugangscode privat halten — zum Tracken brauchen Sie kein Konto.',
            'Abgelaufenes Angebot? Neues unter Gepäcktransfer buchen anfordern.',
            'Ohne Website-Buchung? Hilfe am JRO-Schalter.',
            'Hilfe nötig? Support (ohne Konto) oder Fundsachen. WhatsApp finden Sie unter Support und im Footer.'
          ]
        }
      ],
      timelineTitle: 'Was „Gepäck verfolgen“ zeigt',
      timelineLead: 'Gepäcknummer und Zugangscode eingeben. Tracking sind fünf Statusupdates — kein Live-GPS.',
      timeline: [
        { label: 'Collected at JRO', hint: 'GoLyt hat Ihr Gepäck am Kilimanjaro Airport angenommen' },
        { label: 'Departed JRO → ZNZ', hint: 'Abflug nach Sansibar bestätigt' },
        { label: 'Received in Zanzibar', hint: 'Von Sansibar-Team empfangen' },
        { label: 'In transit to hotel', hint: 'Unterwegs zum Hotel Ihrer Buchung' },
        { label: 'Delivered at hotel', hint: 'Verifizierte Übergabe im Sansibar-Hotel' }
      ],
      foot: 'Bereit? Online buchen und leicht nach Sansibar reisen.'
    },
    services: {
      title: 'Leistungen',
      lead: 'Korridor-Transfer plus Gepäck-Tracking mit Gepäcknummer und Zugangscode. Weitere Routen folgen.',
      empty: 'Produktdetails erscheinen, sobald die API erreichbar ist.',
      loading: 'Produkt wird geladen…'
    },
    homePricing: {
      title: 'Einfache, transparente Preise',
      amount: '89 $',
      per: 'PRO GEPÄCKSTÜCK · BIS 20 KG',
      excess: '4 $ je Extra-kg',
      cta: 'Transfer buchen',
      includes: [
        'Annahme am Kilimanjaro Airport',
        'Lufttransfer nach Sansibar',
        'Hotelzustellung',
        'Fünf Live-Tracking-Updates'
      ]
    },
    homePartners: {
      kicker: 'GOLYT GESCHÄFTSPARTNER',
      title: 'Für bessere Reise-Partnerschaften.',
      lead:
        'Bieten Sie Ihren Kunden einen reibungsloseren Gepäcktransfer — und Ihrem Team Tools für Buchungen, Tracking und Performance.',
      benefits: [
        'Eigenes Dashboard',
        'Vorzugskonditionen',
        'Performance-Reporting',
        'Einzel- und Gruppenbuchungen',
        'Verifiziertes Tracking'
      ],
      ctaJoin: 'Geschäftspartner werden',
      ctaLogin: 'Partner-Login',
      enquiryTitle: 'Geschäftspartner werden',
      enquiryLead: 'Teilen Sie ein paar Angaben — das GoLyt-Team meldet sich nach Prüfung.',
      fields: {
        businessName: 'Firmenname',
        contactPerson: 'Ansprechpartner',
        email: 'Geschäftliche E-Mail',
        phone: 'Telefon / WhatsApp',
        message: 'Nachricht (optional)'
      },
      submit: 'Anfrage senden',
      sending: 'Wird gesendet…',
      sent: 'Danke — das GoLyt-Team meldet sich. Dashboard-Zugang folgt nach Freigabe.'
    },
    homeFaq: {
      title: 'Häufige Fragen',
      lead: 'Kurzantworten zu Gepäck, Tracking und Hotelzustellung.',
      more: 'Alle FAQ ansehen',
      items: [
        {
          q: 'Muss ich mein Sansibar-Gepäck auf Safari mitnehmen?',
          a: 'Nein. Geben Sie es am JRO an GoLyt ab — wir transferieren es per Luftfracht an Ihr Sansibar-Hotel.'
        },
        {
          q: 'Was kostet der Service?',
          a: '89 $ pro Gepäckstück bis 20 kg; 4 $ je zusätzlichem kg.'
        },
        {
          q: 'Wie verfolge ich mein Gepäck?',
          a: 'Geben Sie Gepäcknummer und Zugangscode auf der Tracking-Seite ein, um die fünf Updates zu sehen.'
        },
        {
          q: 'Wird mein Gepäck ans Hotel geliefert?',
          a: 'Ja. GoLyt liefert an das Sansibar-Hotel Ihrer Buchung — Sie müssen nicht am Schalter abholen.'
        }
      ]
    },
    whatsapp: {
      label: 'Per WhatsApp chatten',
      href: 'https://wa.me/255777000111',
      message: 'Hallo GoLyt — ich habe eine Frage zum Gepäcktransfer zu meinem Sansibar-Hotel.'
    },
    homeTrack: {
      title: 'Gepäck verfolgen',
      lead: 'Geben Sie Gepäcknummer und Zugangscode ein, um die neuesten Updates zu sehen.',
      placeholder: 'z. B. BG-000123',
      cta: 'Gepäck verfolgen'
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
      title: 'Häufige Fragen',
      lead: 'Antworten zu Buchung, Flughafenübergabe, Tracking, Zustellung und Sicherheit.',
      sections: [
        {
          id: 'booking',
          title: 'Buchung und Preise',
          items: [
            {
              q: 'Was macht GoLyt?',
              a: 'GoLyt transferiert Ihr Gepäck für Sansibar vom Annahme-Punkt am JRO an das Sansibar-Hotel Ihrer Buchung — damit Sie safari ohne Gepäck reisen können.'
            },
            {
              q: 'Kann ich online oder über einen Reiseveranstalter buchen?',
              a: 'Ja. Buchen Sie direkt online oder über Ihren Reiseveranstalter.'
            },
            {
              q: 'Welche Angaben brauche ich?',
              a: 'Gepäckdetails, JRO-Ankunft und Sansibar-Hotel, dann Zahlung abschließen.'
            },
            {
              q: 'Kann ich mehr als ein Gepäckstück senden?',
              a: 'Ja. Wählen Sie beim Buchen die Anzahl — der Preis gilt pro Stück.'
            },
            {
              q: 'Was kostet der Service?',
              a: '89 $ pro Gepäckstück bis 20 kg, plus 4 $ je zusätzlichem kg.'
            },
            {
              q: 'Was, wenn mein Gepäck über 20 kg wiegt?',
              a: 'Jedes kg über 20 kg kostet zusätzlich 4 $.'
            }
          ]
        },
        {
          id: 'handover',
          title: 'Flughafenübergabe und Transfer',
          items: [
            {
              q: 'Wo gebe ich mein Gepäck ab?',
              a: 'Am GoLyt-Annahmepunkt am Kilimanjaro Airport (JRO).'
            },
            {
              q: 'Was passiert bei der Übergabe?',
              a: 'GoLyt erfasst, kennzeichnet, fotografiert und versiegelt das Gepäck.'
            },
            {
              q: 'Wie kommt mein Gepäck nach Sansibar?',
              a: 'Per Lufttransport unter versiegelter Verwahrung zu Ihrem Sansibar-Hotel.'
            }
          ]
        },
        {
          id: 'tracking',
          title: 'Tracking und Zustellung',
          items: [
            {
              q: 'Wie verfolge ich mein Gepäck?',
              a: 'Geben Sie Gepäcknummer und Zugangscode vom JRO-Agenten auf der Tracking-Seite ein. Kein Konto nötig.'
            },
            {
              q: 'Was sind die fünf Tracking-Updates?',
              a: 'Collected at JRO Airport → Departed JRO → ZNZ → Received in Zanzibar → In transit to your hotel → Delivered at your hotel.'
            },
            {
              q: 'Wohin wird mein Gepäck geliefert?',
              a: 'An das Sansibar-Hotel Ihrer Buchung.'
            },
            {
              q: 'Muss ich am Schalter abholen?',
              a: 'Nein. GoLyt liefert ans Hotel — es gibt keinen separaten Abholschalter.'
            }
          ]
        },
        {
          id: 'safety',
          title: 'Sicherheit',
          items: [
            {
              q: 'Ist die Handhabung sicher?',
              a: 'Ja. Jedes Stück wird fotografiert und versiegelt. Verbotene Gegenstände werden abgelehnt. Verifizierte Hotelübergabe schließt ab.'
            },
            {
              q: 'Gibt es Live-GPS?',
              a: 'Nein. Tracking sind fünf Statusmeilensteine — keine Live-Karten oder GPS.'
            },
            {
              q: 'Was tun bei fehlendem Gepäck?',
              a: 'Nutzen Sie Fundsachen auf dieser Website — auch ohne GoLyt-Reise. Wir öffnen einen CX-Fall und melden uns.'
            }
          ]
        }
      ]
    },
    lostAndFound: {
      title: 'Fundsachen',
      lead: 'Melden Sie fehlendes Gepäck — mit oder ohne GoLyt. Wir öffnen einen CX-Fall und folgen nach.',
      formHint: 'Tragen Sie ein, was Sie wissen. Gepäckcode oder Buchung helfen bei GoLyt; Flug und Hotel helfen ohne GoLyt.',
      optionalRefs: 'Optionale Reisedaten',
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
      bagCode: 'Gepäckcode (optional)',
      bagCodeHint: 'z. B. BG-000123',
      bookingNumber: 'Buchungsnummer (optional)',
      bookingNumberHint: 'z. B. BK-…',
      travelDate: 'Reisedatum (optional)',
      airlineFlight: 'Airline / Flug (optional)',
      airlineFlightHint: 'z. B. KQ 480',
      arrivalDate: 'Ankunftsdatum (optional)',
      hotelName: 'Hotel oder Unterkunft (optional)',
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
        'Gepäcknummer und Zugangscode sind privat — nicht öffentlich teilen.',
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
      nextTrack: 'Nach der Annahme erhalten Sie Gepäcknummer und Zugangscode zum Tracken.',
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
      title: 'Gepäck verfolgen',
      lead: 'Geben Sie Gepäcknummer und Zugangscode ein, um die neueste Aktualisierung zu sehen.',
      code: 'Gepäcknummer',
      codePlaceholder: 'z. B. BG-000123',
      token: 'Zugangscode',
      tokenPlaceholder: 'Zugangscode eingeben',
      submit: 'Gepäck verfolgen',
      journeyTitle: 'Die Reise Ihres Gepäcks',
      updated: 'Zuletzt aktualisiert',
      statusLabel: 'Aktueller Status',
      pickup: 'Hotelzustellung',
      timeline: 'Statuszeitlinie',
      supportCta: 'GoLyt Support kontaktieren',
      missingFields: 'Bitte Gepäcknummer und Zugangscode eingeben.',
      milestones: [
        'Collected at JRO',
        'Departed JRO → ZNZ',
        'Received in Zanzibar',
        'In transit to hotel',
        'Delivered at hotel'
      ]
    },
    partnerAccess: {
      kicker: 'GESCHÄFTSPARTNER',
      title: 'Geschäftspartner-Dashboard',
      lead: 'Greifen Sie auf Ihr GoLyt-Partner-Dashboard zu — Buchungen, Tracking und Performance.',
      tabNew: 'Neuer Partner',
      tabLogin: 'Partner-Login',
      note: 'Für freigegebene GoLyt-Geschäftspartner.',
      businessName: 'Firmenname',
      primaryContact: 'Ansprechpartner',
      email: 'E-Mail',
      phone: 'Telefon / WhatsApp',
      phonePlaceholder: '712 345 678',
      website: 'Website',
      websitePlaceholder: 'www.firma.com',
      password: 'Passwort',
      showPassword: 'Passwort zeigen',
      hidePassword: 'Passwort verbergen',
      signIn: 'Anmelden',
      forgot: 'Passwort vergessen?',
      submitApplication: 'Partnerantrag senden',
      submitting: 'Bitte warten…',
      validationTitle: 'Angaben prüfen',
      missingBusinessName: 'Bitte Firmenname eingeben.',
      missingContact: 'Bitte Ansprechpartner eingeben.',
      missingEmail: 'Bitte geschäftliche E-Mail eingeben.',
      invalidEmail: 'Bitte eine gültige E-Mail eingeben (z. B. name@firma.com).',
      invalidPhone:
        'Bitte eine gültige Ortsnummer nach der festgelegten Ländervorwahl eingeben (z. B. 777 000 111 mit +255).',
      missingPhone: 'Bitte Telefonnummer nach der Ländervorwahl eingeben.',
      missingWebsite: 'Bitte geschäftliche Website nach https:// eingeben.',
      invalidWebsite:
        'Bitte einen gültigen Website-Host eingeben (z. B. www.firma.com).',
      missingPassword: 'Bitte ein Passwort für Ihr Partnerkonto erstellen.',
      weakPassword: 'Bitte ein stärkeres Passwort wählen, das die Anforderungen erfüllt.',
      missingLoginEmail: 'Bitte Partner-E-Mail zum Anmelden eingeben.',
      missingLoginPassword: 'Bitte Passwort zum Anmelden eingeben.'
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
      title: 'Wie können wir helfen?',
      lead: 'Hilfe zu Buchung, Gepäck-Tracking oder Hotelzustellung.',
      bookingTitle: 'Buchung & Gepäck-Support',
      bookingBody:
        'Kontaktieren Sie GoLyt zu einer Buchung, Gepäck in Verwahrung oder Hotelzustellung. Geben Sie Buchungsreferenz oder Gepäcknummer an.',
      bookingCta: 'GoLyt Support kontaktieren',
      lostTitle: 'Fundsachen',
      lostBody:
        'Etwas verloren oder gefunden? Sagen Sie uns, was es ist, wo es zuletzt gesehen wurde und wie wir Sie erreichen.',
      lostCta: 'Fundsache melden',
      lostNote: 'Bei verzögertem oder fehlendem GoLyt-Gepäck während des Transfers nutzen Sie Buchung & Gepäck-Support.',
      whatsapp: 'Per WhatsApp chatten',
      formTitle: 'GoLyt Support kontaktieren',
      formLead: 'Beschreiben Sie Ihr Anliegen. Buchungs- oder Gepäcknummer angeben, falls vorhanden.',
      name: 'Ihr Name',
      email: 'E-Mail',
      subject: 'Betreff',
      message: 'Nachricht',
      send: 'Nachricht senden',
      sending: 'Wird gesendet…',
      sent: 'Nachricht bereit — Ihr E-Mail-Programm öffnet sich zum Senden an GoLyt.',
      closeForm: 'Zurück'
    },
    footer: {
      rights: 'Gepäck am JRO entgegengenommen und an Ihr Sansibar-Hotel geliefert.',
      explore: 'Entdecken',
      support: 'Support',
      partners: 'Geschäftspartner',
      links: {
        how: 'So funktioniert’s',
        about: 'Über GoLyt',
        trackMyBag: 'Gepäck verfolgen',
        faq: 'Sicherheit & FAQ',
        lostAndFound: 'Fundsachen',
        contact: 'Kontakt',
        businessPartners: 'Geschäftspartner',
        partnerLogin: 'Partner-Dashboard Login'
      }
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
