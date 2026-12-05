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
      faq: 'FAQs',
      book: 'Book',
      track: 'Track',
      account: 'Account',
      partner: 'Partners',
      support: 'Support',
      terms: 'Terms',
      privacy: 'Privacy'
    },
    lang: 'SW',
    hero: {
      headline: 'You fly to Zanzibar. Bags go by airline.',
      support: 'Leave luggage with GoLyt officers at Kilimanjaro, travel light to Zanzibar, and track every custody update until you collect.',
      ctaBook: 'Book Luggage Transfer',
      ctaTrack: 'Track a bag',
      ctaGuide: 'Traveller guide',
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
      title: 'Two journeys, one arrival',
      lead: 'The corridor is clear: you take the passenger flight from KIA to Zanzibar; GoLyt moves your bags separately through the airline — and bag tracking shows each custody step on a private link.',
      vs: 'and',
      youKicker: 'Passenger',
      youTitle: 'You travel',
      youBody: 'Fly from Kilimanjaro International Airport (KIA) to Zanzibar yourself — free of the bags in GoLyt custody.',
      youPath: 'KIA → your Zanzibar flight → hotel',
      bagsKicker: 'Luggage',
      bagsTitle: 'Bags transfer separately',
      bagsBody: 'Officers seal your luggage and hand it to the airline. Follow bag tracking status from intake to Zanzibar storage until you collect.',
      bagsPath: 'KIA intake → airline handover → ZNZ storage → desk'
    },
    how: {
      title: 'How it works',
      lead: 'Book, leave bags at KIA, fly to Zanzibar yourself, track custody updates, then collect when ready.',
      steps: [
        { title: 'Book', body: 'Enter bag count (and optional estimated weight), then share your KIA arrival and Zanzibar onward flight.' },
        { title: 'Leave bags at KIA', body: 'Officers label, photograph, and seal bags into GoLyt custody at Kilimanjaro intake.' },
        { title: 'You fly; track bags', body: 'You take the passenger flight to Zanzibar. Bags transfer separately via the airline while bag tracking shows sealed custody events.' },
        { title: 'Collect in Zanzibar', body: 'When tracking shows ready, collect with ID at the Zanzibar pickup desk.' }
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
          note: 'The amount you pay online is the GoLyt service fee (retail rate + any excess). Airline cargo paperwork is handled by GoLyt Finance — you do not upload those documents. Business Partners book via the partner portal; walk-ins use the KIA desk.'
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
    pricing: {
      title: 'Pricing',
      lead: 'Transparent quotes before you commit. Amounts shown are the configured retail price.',
      per: 'per bag',
      note: 'Final charge follows your quotation. Card (CRDB) is the primary method; mobile money is also available.',
      empty: 'Retail pricing is not available yet. Please check back shortly.',
      loading: 'Loading pricing…'
    },
    about: {
      title: 'About GoLyt',
      lead: 'Built for travellers who fly KIA to Zanzibar while luggage transfers separately — with bag tracking on every custody step.',
      body: 'GoLyt’s Kilimanjaro → Zanzibar pilot keeps you on the passenger flight and your bags in sealed custody: intake at KIA, airline handover, Zanzibar storage, then verified collection. Bag tracking gives you a private status timeline — not live GPS. This site is for travellers; officers use the ops app and console.',
      values: [
        { title: 'Split journeys', body: 'You fly light. Bags move separately through the airline under GoLyt custody.' },
        { title: 'Bag tracking', body: 'Follow sealed custody events on a private track link from intake to ready for collection.' },
        { title: 'Clear updates', body: 'Status timelines and pickup details — no live maps, no GPS.' }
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
      title: 'FAQs',
      items: [
        { q: 'Do my bags fly with me?', a: 'No. You travel KIA → Zanzibar on the passenger flight. Bags are sealed at Kilimanjaro and transferred separately through the airline under GoLyt custody.' },
        { q: 'Can I track my bags?', a: 'Yes. Bag tracking is included: use your bag code and private token on this site to see the custody timeline and pickup details.' },
        { q: 'Where do bags go?', a: 'Kilimanjaro intake → sealed custody → airline handover → Zanzibar storage → collection.' },
        { q: 'Do I need a mobile app?', a: 'No for the pilot. Book and use bag tracking on this website with your private track link. Officers use a separate ops app.' },
        { q: 'Is there live GPS tracking?', a: 'No. Bag tracking is status-based custody events on a private link — not live maps or GPS.' },
        { q: 'How do I pay?', a: 'Pay the GoLyt service fee by card (CRDB Bank online payments — Visa / Mastercard and other accepted cards) or mobile money. Cargo costs are handled separately by GoLyt Finance.' },
        { q: 'Who can collect?', a: 'The named traveller with ID verification at the pickup desk.' }
      ]
    },
    terms: {
      title: 'Terms of use',
      body: [
        'GoLyt provides luggage storage and transfer services under sealed custody procedures.',
        'Bookings are confirmed when travel details are accepted and, once payments are live, when payment succeeds.',
        'Prohibited items must not be presented. Officers may refuse bags that fail intake checks.',
        'Collection requires identity verification matching the booking.',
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
      lead: 'You fly KIA → Zanzibar. Bags transfer separately via the airline, with bag tracking on a private link. We’ll quote first, then take your travel details.',
      welcome: 'You’re in the right place.',
      welcomeBody: 'Pay GoLyt online, hand bags to officers at Kilimanjaro, travel light to Zanzibar, track custody, and receive delivery at your hotel.',
      steps: {
        bags: 'Bags',
        quote: 'Quote',
        travel: 'Travel',
        confirm: 'Confirm',
        done: 'Done'
      },
      stepBagsTitle: 'How many bags?',
      stepBagsLead: 'Choose how many bags you will leave in custody at KIA for the corridor transfer.',
      stepQuoteTitle: 'Your quote',
      stepQuoteLead: 'Transparent total before you share travel details.',
      stepTravelTitle: 'Your journey',
      stepTravelLead: 'Your KIA arrival, Zanzibar flight, and hotel — you travel; bags move separately with the airline and finish at your hotel.',
      stepConfirmTitle: 'Confirm & pay',
      stepConfirmLead: 'Pay GoLyt’s service fee now. Airline cargo payment is handled by GoLyt Finance before dispatch.',
      stepDoneTitle: 'You’re booked',
      stepDoneLead: 'Payment confirmed. Here is what happens next on the corridor.',
      product: 'Product',
      bags: 'Number of bags',
      bagHint: 'Count bags you will leave at KIA for separate airline transfer.',
      estimatedWeight: 'Estimated weight per bag (kg)',
      estimatedWeightHint: 'Optional. Used to estimate excess weight above the allowance.',
      estimatedWeightPlaceholder: 'e.g. 23',
      perBag: 'per bag',
      continueQuote: 'Continue to quote',
      quote: 'Get quote',
      quoteReady: 'Quote ready',
      quoteSummary: 'Quote summary',
      quoteBase: 'Base',
      quoteExcess: 'Excess weight',
      quoteTotalLine: 'Total',
      expires: 'Valid until',
      changeSelection: 'Change bag count',
      continueTravel: 'Continue with this quote',
      travel: 'Travel details',
      arrivalGroup: 'Kilimanjaro arrival',
      znzGroup: 'Zanzibar onward',
      extrasGroup: 'Optional details',
      flight: 'International arrival flight',
      kiaDate: 'KIA arrival date',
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
      payNote: 'Most travellers pay by card via CRDB Bank online payments. This is GoLyt’s service fee — cargo payment is completed later by Finance before bags fly.',
      bookingReady: 'Booking created',
      bookingReadyBody: 'Your trip is reserved. Complete payment to confirm and open the booking for KIA officers.',
      paidReady: 'Payment confirmed',
      nextKia: 'At KIA, hand your bags to a GoLyt officer. They will seal them and prepare the Finance shipment.',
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
      lead: 'Follow sealed custody updates for bags transferring separately via the airline to your hotel. Enter the bag code and private token from your GoLyt message or officer.',
      code: 'Bag code',
      token: 'Tracking token',
      submit: 'Show status',
      updated: 'Last updated',
      pickup: 'Pickup',
      timeline: 'Custody timeline',
      openPage: 'Open printable track page'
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
      legKia: 'KIA',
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
      rights: 'GoLyt pilot · You fly KIA → Zanzibar · Bags via airline · Bag tracking',
      ops: 'Officers use the GoLyt ops app and console.',
      explore: 'Explore',
      travel: 'Travel',
      company: 'Company'
    },
    common: {
      select: 'Select…',
      error: 'Something went wrong.',
      needQuote: 'Get a quote first.'
    }
  },
  sw: {
    brand: 'GoLyt',
    tagline: 'Nenda mwepesi. Chunguza zaidi.',
    nav: {
      home: 'Nyumbani',
      how: 'Jinsi inavyofanya kazi',
      guide: 'Mwongozo',
      services: 'Huduma',
      pricing: 'Bei',
      about: 'Kuhusu',
      contact: 'Mawasiliano',
      faq: 'Maswali',
      book: 'Weka nafasi',
      track: 'Fuatilia',
      account: 'Akaunti',
      partner: 'Washirika',
      support: 'Msaada',
      terms: 'Masharti',
      privacy: 'Faragha'
    },
    lang: 'EN',
    hero: {
      headline: 'Wewe uruke Zanzibar. Mizigo inaenda kwa ndege.',
      support: 'Kabidhi mizigo kwa maafisa wa GoLyt Kilimanjaro, safiri mwepesi Zanzibar, na fuatilia kila sasisho la ulinzi mpaka uichukue.',
      ctaBook: 'Book Luggage Transfer',
      ctaTrack: 'Fuatilia mzigo',
      ctaGuide: 'Mwongozo wa msafiri',
      channels: {
        title: 'Unaweka nafasi vipi?',
        individual: {
          title: 'Mtu binafsi',
          body: 'Weka nafasi mtandaoni kwa bei ya rejareja.'
        },
        businessPartner: {
          title: 'Business Partner',
          body: 'Waendeshaji utalii na hoteli — ingia kwenye lango la washirika.'
        },
        walkIn: {
          title: 'Walk-in',
          body: 'Umefika KIA bila uhifadhi? Anza mtiririko wa walk-in.'
        }
      }
    },
    journey: {
      title: 'Safari mbili, kufika moja',
      lead: 'Korido ni wazi: wewe unachukua ndege ya abiria kutoka KIA hadi Zanzibar; GoLyt huhamisha mizigo yako tofauti kupitia shirika la ndege — na ufuatiliaji wa mzigo unaonyesha kila hatua ya ulinzi kwenye kiungo cha faragha.',
      vs: 'na',
      youKicker: 'Abiria',
      youTitle: 'Wewe unasafiri',
      youBody: 'Ruka kutoka Uwanja wa Ndege wa Kimataifa wa Kilimanjaro (KIA) kwenda Zanzibar mwenyewe — bila mizigo iliyo katika ulinzi wa GoLyt.',
      youPath: 'KIA → ndege yako ya Zanzibar → hoteli',
      bagsKicker: 'Mizigo',
      bagsTitle: 'Mizigo inahamishwa tofauti',
      bagsBody: 'Maafisa hufunga mizigo na kuikabidhi kwa shirika la ndege. Fuatilia hali ya mzigo kutoka mapokezi hadi uhifadhi Zanzibar mpaka uichukue.',
      bagsPath: 'Mapokezi KIA → uhamisho wa ndege → uhifadhi ZNZ → dawati'
    },
    how: {
      title: 'Jinsi inavyofanya kazi',
      lead: 'Weka nafasi, kabidhi mizigo KIA, ruka Zanzibar mwenyewe, fuatilia sasisho za ulinzi, kisha chukua mizigo ikishakuwa tayari.',
      steps: [
        { title: 'Weka nafasi', body: 'Weka idadi ya mizigo (na uzito unaokadiriwa ikiwa unajua), kisha toa maelezo ya kuwasili KIA na ndege yako ya Zanzibar.' },
        { title: 'Kabidhi mizigo KIA', body: 'Maafisa huweka lebo, picha, na mihuri — mizigo inaingia ulinzi wa GoLyt Kilimanjaro.' },
        { title: 'Wewe uruke; fuatilia mizigo', body: 'Unachukua ndege ya abiria kwenda Zanzibar. Mizigo inahamishwa tofauti kupitia shirika la ndege huku ufuatiliaji ukionyesha matukio ya ulinzi.' },
        { title: 'Chukua Zanzibar', body: 'Ufuatiliaji ukionyesha tayari, chukua kwa kitambulisho kwenye dawati la Zanzibar.' }
      ],
      guideCta: 'Soma mwongozo kamili wa msafiri'
    },
    guide: {
      kicker: 'Mwongozo wa msafiri',
      title: 'Weka nafasi, lipa, fuatilia hadi hoteli',
      lead: 'Maelezo mafupi ya tovuti ya GoLyt: nukuu, hoteli, malipo mtandaoni, kuwacha mizigo KIA, na uwasilishaji kwenye hoteli yako Zanzibar.',
      tocLabel: 'Nenda sehemu',
      ctaBook: 'Anza kuweka nafasi',
      ctaTrack: 'Fuatilia mzigo',
      ctaFaq: 'Angalia maswali',
      toc: [
        { id: 'guide-need', n: '01', label: 'Unachohitaji' },
        { id: 'guide-book', n: '02', label: 'Weka nafasi na ulipe' },
        { id: 'guide-kia', n: '03', label: 'Kilimanjaro' },
        { id: 'track-timeline', n: '04', label: 'Ratiba ya ufuatiliaji' },
        { id: 'guide-tips', n: '05', label: 'Vidokezo' }
      ],
      flow: [
        { title: 'Nukuu', body: 'Mizigo + kg hiari' },
        { title: 'Safari', body: 'Ndege + hoteli' },
        { title: 'Lipa', body: 'Kadi (CRDB) / pesa za simu' },
        { title: 'KIA', body: 'Kabidhi mizigo' },
        { title: 'Fuatilia', body: 'Sasisho tano' },
        { title: 'Hoteli', body: 'Imewasilishwa' }
      ],
      sections: [
        {
          id: 'guide-need',
          title: 'Unachohitaji',
          lead: 'Jiandae kabla ya kufungua Book Luggage Transfer.',
          bullets: [
            'Barua pepe na namba ya simu',
            'Maelezo ya pasipoti kwa akaunti yako',
            'Ndege ya kimataifa inayowasili KIA',
            'Jina la hoteli Zanzibar (inahitajika kwa uwasilishaji)',
            'Idadi ya mizigo na uzito wa jumla unaokadiriwa (uzito zaidi ya kg 20 hulipishwa kwa kila kilo)',
            'Kadi (CRDB mtandaoni) au pesa za simu kulipa mtandaoni'
          ],
          note: 'Kiasi unacholipa mtandaoni ni ada ya huduma ya GoLyt (bei ya rejareja + ziada yoyote). Nyaraka za shehena ya ndege zinashughulikiwa na Fedha ya GoLyt — huwezi kupakia hati hizo. Washirika wa biashara hutumia portal ya washirika; walk-in hutumia dawati la KIA.'
        },
        {
          id: 'guide-book',
          title: 'Weka nafasi na ulipe kwenye tovuti',
          lead: 'Mizigo inapokelewa KIA tu baada ya malipo kufanikiwa.',
          steps: [
            'Jisajili au ingia Akaunti.',
            'Fungua Book Luggage Transfer, weka idadi ya mizigo na uzito unaokadiriwa (hiari), kisha pata nukuu (inaisha baada ya saa 48). Uzito zaidi ya kg 20 hutumia bei ya ziada kwa kilo.',
            'Weka maelezo ya safari na hoteli yako Zanzibar.',
            'Thibitisha uhifadhi — hali inabaki kusubiri malipo hadi ulipe.',
            'Lipa kwa kadi (CRDB mtandaoni) au pesa za simu. Malipo yakifaulu, uhifadhi hufunguliwa kwa maafisa.',
            'Hifadhi namba ya uhifadhi na barua pepe ya uthibitisho.'
          ],
          note: 'Uhifadhi usiolipwa hauwezi kupokea mizigo. Maliza Lipa kutoka Weka nafasi au baadaye kutoka Akaunti. Mizigo ya ziada au uzito mkubwa KIA inaweza kuunda malipo ya nyongeza kabla ya mapokezi.'
        },
        {
          id: 'guide-kia',
          title: 'Kilimanjaro',
          lead: 'Lete mizigo kwa maafisa wa GoLyt na kitambulisho kinacholingana na uhifadhi.',
          bullets: [
            'Namba ya uhifadhi (kutoka Akaunti au barua pepe)',
            'Pasipoti / kitambulisho',
            'Mizigo na lebo zozote za ndege zilizobaki'
          ],
          note: 'Maafisa hupiga picha na kufunga kila mzigo, kisha hukupa kiungo cha faragha cha ufuatiliaji.'
        },
        {
          id: 'guide-tips',
          title: 'Vidokezo',
          lead: 'Mambo madogo yanayorahisisha safari.',
          bullets: [
            'Hifadhi viungo vya ufuatiliaji kabla ya kuruka — havionyeshi namba ya pasipoti.',
            'Nukuu ikiisha, omba mpya kwenye Weka nafasi.',
            'Umewasili bila uhifadhi wa tovuti? Maafisa wanaweza kusaidia dawati la KIA.',
            'Unahitaji msaada kwa mzigo njiani? Tumia Msaada au Mawasiliano kutoka akaunti yako.'
          ]
        }
      ],
      timelineTitle: 'Fuatilia inaonyesha nini',
      timelineLead: 'Ufuatiliaji ni sasisho za ulinzi — si GPS hai.',
      timeline: [
        { label: 'Imepokelewa Kilimanjaro', hint: 'Maafisa walipokea mzigo wako KIA' },
        { label: 'Imeondoka kwenda Zanzibar', hint: 'Kuondoka kwa ndege kumethibitishwa' },
        { label: 'Imepokelewa Zanzibar', hint: 'Imepokelewa na maafisa wa Zanzibar' },
        { label: 'Njiani kwenda hoteli', hint: 'Inaelekea hoteli yako' },
        { label: 'Imewasilishwa hoteli', hint: 'Ukabidhaji uliothibitishwa kwenye hoteli iliyo kwenye uhifadhi wako' }
      ],
      foot: 'Tayari unapokuwa tayari — weka nafasi mtandaoni, kisha safiri mwepesi Zanzibar.'
    },
    services: {
      title: 'Huduma',
      lead: 'Uhamishaji wa korido pamoja na ufuatiliaji wa mzigo kwa kiungo cha faragha. Njia zaidi zitafunguliwa baadaye.',
      empty: 'Maelezo ya bidhaa yataonekana API ikipatikana.',
      loading: 'Inapakia bidhaa…'
    },
    pricing: {
      title: 'Bei',
      lead: 'Nukuu wazi kabla ya kujitolea. Bei zinazoonyeshwa ni bei ya rejareja iliyosanidiwa.',
      per: 'kwa mzigo',
      note: 'Malipo ya mwisho yatafuata nukuu yako. Kadi (CRDB) ndiyo njia kuu; pesa za simu zinapatikana pia.',
      empty: 'Bei ya rejareja haipatikani bado. Tafadhali rudi baadaye.',
      loading: 'Inapakia bei…'
    },
    about: {
      title: 'Kuhusu GoLyt',
      lead: 'Imejengwa kwa wasafiri wanaoruka KIA hadi Zanzibar huku mizigo ikisafiri tofauti — na ufuatiliaji wa mzigo katika kila hatua ya ulinzi.',
      body: 'Majaribio ya GoLyt Kilimanjaro → Zanzibar yanakuacha kwenye ndege ya abiria na mizigo katika ulinzi wenye muhuri: mapokezi KIA, uhamisho wa ndege, uhifadhi Zanzibar, kisha uchukuaji uliothibitishwa. Ufuatiliaji wa mzigo unakupa ratiba ya hali ya faragha — si GPS hai. Tovuti hii ni kwa wasafiri; maafisa hutumia programu na dashibodi.',
      values: [
        { title: 'Safari zilizotenganishwa', body: 'Wewe unasafiri mwepesi. Mizigo inahamishwa tofauti kupitia shirika la ndege chini ya ulinzi wa GoLyt.' },
        { title: 'Ufuatiliaji wa mzigo', body: 'Fuatilia matukio ya ulinzi wenye muhuri kwenye kiungo cha faragha kutoka mapokezi hadi utayari wa kuchukua.' },
        { title: 'Taarifa wazi', body: 'Ratiba ya hali na maelezo ya kuchukua — hakuna ramani hai wala GPS.' }
      ]
    },
    contact: {
      title: 'Mawasiliano',
      lead: 'Maswali kuhusu uhifadhi, uchukuaji, au mzigo uliolindwa.',
      desk: 'Dawati la kuchukua (majaribio)',
      place: 'Sehemu ya kuchukua Zanzibar (thibitisha kwenye kiungo chako)',
      hours: 'Kila siku 08:00–20:00 EAT',
      phone: '+255 000 000 000',
      email: 'hello@golyt.example',
      formTitle: 'Tuma ujumbe',
      subject: 'Mada',
      message: 'Ujumbe',
      send: 'Tuma',
      signedInNote: 'Ujumbe ukiwa umeingia hufungua tiketi ya msaada.',
      guestNote: 'Wageni wanaweza kututumia barua pepe. Ingia ili kufungua tiketi.',
      sent: 'Ujumbe umetumwa.'
    },
    faq: {
      title: 'Maswali yanayoulizwa sana',
      items: [
        { q: 'Je, mizigo inasafiri nami?', a: 'Hapana. Wewe unasafiri KIA → Zanzibar kwa ndege ya abiria. Mizigo inafungwa Kilimanjaro na kuhamishwa tofauti kupitia shirika la ndege chini ya ulinzi wa GoLyt.' },
        { q: 'Je, naweza kufuatilia mizigo yangu?', a: 'Ndiyo. Ufuatiliaji wa mzigo unajumuishwa: tumia msimbo wa mzigo na tokeni ya faragha kwenye tovuti hii kuona ratiba ya ulinzi na maelezo ya kuchukua.' },
        { q: 'Mizigo inaenda wapi?', a: 'Mapokezi KIA → ulinzi wenye muhuri → uhamisho wa ndege → uhifadhi Zanzibar → uchukuaji.' },
        { q: 'Je, nahitaji programu ya simu?', a: 'Hapana kwa majaribio. Weka nafasi na tumia ufuatiliaji wa mzigo kwenye tovuti hii kwa kiungo chako cha faragha. Maafisa hutumia programu tofauti.' },
        { q: 'Je, kuna GPS hai?', a: 'Hapana. Ufuatiliaji wa mzigo ni matukio ya hali ya ulinzi kwenye kiungo cha faragha — si ramani hai wala GPS.' },
        { q: 'Ninalipaje?', a: 'Lipa ada ya huduma ya GoLyt kwa kadi (malipo ya mtandaoni ya CRDB Bank — Visa / Mastercard na kadi zinazokubaliwa) au pesa za simu. Gharama za shehena hushughulikiwa tofauti na Fedha ya GoLyt.' },
        { q: 'Nani anaweza kuchukua?', a: 'Msafiri aliyetajwa kwa uthibitisho wa kitambulisho kwenye dawati.' }
      ]
    },
    terms: {
      title: 'Masharti ya matumizi',
      body: [
        'GoLyt hutoa uhifadhi na uhamishaji wa mizigo chini ya taratibu za ulinzi wenye muhuri.',
        'Uhifadhi unathibitishwa maelezo ya safari yakikubaliwa na, malipo yakianza, malipo yakifaulu.',
        'Vifaa vilivyokatazwa havipaswi kuwasilishwa. Maafisa wanaweza kukataa mizigo isiyopita ukaguzi.',
        'Uchukuaji unahitaji uthibitisho wa kitambulisho kinacholingana na uhifadhi.',
        'Masharti haya ya majaribio yanaweza kubadilishwa huduma ikipanuka.'
      ]
    },
    privacy: {
      title: 'Faragha',
      body: [
        'Tunakusanya utambulisho, mawasiliano, safari, na maelezo ya mizigo yanayohitajika kwa ulinzi na uchukuaji.',
        'Viungo vya ufuatiliaji hutumia tokeni za faragha — usivishiriki hadharani.',
        'Ufikiaji wa wafanyakazi unawekewa vikwazo kwa majukumu. Akaunti za wateja zimetenganishwa na maafisa.',
        'Data ya malipo itashughulikiwa kwa mujibu wa mahitaji yanayotumika malipo yakianza.',
        'Wasiliana nasi kuomba masasisho ya akaunti wakati wa majaribio.'
      ]
    },
    book: {
      title: 'Weka nafasi na GoLyt',
      lead: 'Wewe uruke KIA → Zanzibar. Mizigo inahamishwa tofauti kupitia shirika la ndege, na ufuatiliaji wa mzigo kwa kiungo cha faragha. Tutakupa nukuu kwanza, kisha maelezo ya safari.',
      welcome: 'Uko mahali sahihi.',
      welcomeBody: 'Lipa GoLyt mtandaoni, kabidhi mizigo kwa maafisa Kilimanjaro, safiri mwepesi Zanzibar, fuatilia ulinzi, na pokea mizigo hotelini.',
      steps: {
        bags: 'Mizigo',
        quote: 'Nukuu',
        travel: 'Safari',
        confirm: 'Thibitisha',
        done: 'Imekamilika'
      },
      stepBagsTitle: 'Mizigo mingapi?',
      stepBagsLead: 'Chagua idadi ya mizigo utakayoacha katika ulinzi KIA kwa uhamishaji wa korido.',
      stepQuoteTitle: 'Nukuu yako',
      stepQuoteLead: 'Jumla wazi kabla ya kushiriki maelezo ya safari.',
      stepTravelTitle: 'Safari yako',
      stepTravelLead: 'Kuwasili KIA, ndege ya Zanzibar, na hoteli — wewe unasafiri; mizigo inaenda tofauti na shirika la ndege na kumalizia hotelini.',
      stepConfirmTitle: 'Thibitisha na lipa',
      stepConfirmLead: 'Lipa ada ya huduma ya GoLyt sasa. Malipo ya shehena hushughulikiwa na Fedha kabla ya kuondoka.',
      stepDoneTitle: 'Uhifadhi umekamilika',
      stepDoneLead: 'Malipo yamethibitishwa. Hivi ndivyo korido inavyoendelea.',
      product: 'Bidhaa',
      bags: 'Idadi ya mizigo',
      bagHint: 'Hesabu mizigo utakayoacha KIA ili ihamishwe tofauti kupitia shirika la ndege.',
      estimatedWeight: 'Uzito unaokadiriwa kwa mzigo (kg)',
      estimatedWeightHint: 'Si lazima. Hutumika kukadiria uzito wa ziada juu ya kiwango kinachoruhusiwa.',
      estimatedWeightPlaceholder: 'mf. 23',
      perBag: 'kwa mzigo',
      continueQuote: 'Endelea kupata nukuu',
      quote: 'Pata nukuu',
      quoteReady: 'Nukuu iko tayari',
      quoteSummary: 'Muhtasari wa nukuu',
      quoteBase: 'Msingi',
      quoteExcess: 'Uzito wa ziada',
      quoteTotalLine: 'Jumla',
      expires: 'Inatumika hadi',
      changeSelection: 'Badilisha idadi ya mizigo',
      continueTravel: 'Endelea na nukuu hii',
      travel: 'Maelezo ya safari',
      arrivalGroup: 'Kuwasili Kilimanjaro',
      znzGroup: 'Kuendelea Zanzibar',
      extrasGroup: 'Maelezo ya hiari',
      flight: 'Ndege ya kuwasili kimataifa',
      kiaDate: 'Tarehe ya kuwasili KIA',
      znzDate: 'Tarehe ya kuwasili Zanzibar',
      znzDeparture: 'Tarehe ya kuondoka Zanzibar',
      bagTravelHint:
        'Mizigo inaruka siku baada ya kuwasili Zanzibar, ndani ya siku mbili, na kabla ya kuondoka kwako.',
      stayDatesRequired: 'Weka tarehe za kuwasili KIA, kuwasili Zanzibar, na kuondoka Zanzibar.',
      znzBeforeKia: 'Kuwasili Zanzibar lazima iwe siku ya kuwasili KIA au baadaye.',
      departureTooSoon:
        'Kuondoka Zanzibar lazima iwe angalau siku mbili baada ya kuwasili Zanzibar ili mizigo iweze kuhamishwa.',
      znzFlight: 'Ndege ya Zanzibar',
      addFlightOption: 'Nyingine / ongeza ndege…',
      addIntlFlight: 'Andika ndege yako ya kuwasili (mf. KQ 480)',
      addZnzFlight: 'Andika ndege yako ya Zanzibar (mf. PW 714)',
      operator: 'Opereta wa utalii',
      operatorPlaceholder: 'Chagua opereta wa utalii (si lazima)',
      addOperatorOption: 'Nyingine / ongeza opereta…',
      addOperatorPrompt: 'Andika jina la opereta wako wa utalii',
      reference: 'Rejea ya uhifadhi',
      hotel: 'Hoteli Zanzibar',
      hotelRequired: 'Chagua hoteli yako Zanzibar — mizigo inapelekwa huko.',
      addHotelOption: 'Nyingine / ongeza hoteli…',
      addHotelPrompt: 'Andika jina la hoteli yako Zanzibar',
      notes: 'Maelezo kwa maafisa',
      back: 'Rudi',
      create: 'Unda uhifadhi',
      needAccountTitle: 'Karibu ukamilike',
      needAccount: 'Ingia au fungua akaunti bure ili kugeuza nukuu hii kuwa uhifadhi. Nukuu yako itabaki tayari.',
      signInCta: 'Ingia kuendelea',
      payProvider: 'Njia ya malipo',
      mobileMoney: 'Pesa za simu',
      card: 'Kadi (CRDB)',
      payStub: 'Lipa sasa',
      payNote: 'Wasafiri wengi hulipa kwa kadi kupitia malipo ya mtandaoni ya CRDB Bank. Hii ni ada ya huduma ya GoLyt — malipo ya shehena hukamilishwa baadaye na Fedha kabla ya ndege.',
      bookingReady: 'Uhifadhi umeundwa',
      bookingReadyBody: 'Safari yako imehifadhiwa. Kamilisha malipo ili kuthibitisha na kufungua uhifadhi kwa maafisa wa KIA.',
      paidReady: 'Malipo yamethibitishwa',
      nextKia: 'KIA, kabidhi mizigo kwa afisa wa GoLyt. Wataifunga muhuri na kuandaa shehena kwa Fedha.',
      nextTrack: 'Baada ya kupokelewa utapata kiungo cha faragha cha kufuatilia kila mzigo.',
      nextHotel: 'Zanzibar, mizigo inapelekwa hotelini kwenye uhifadhi wako — si dawati la kuchukua.',
      viewAccount: 'Angalia uhifadhi wangu',
      goTrack: 'Fungua ufuatiliaji',
      bookAnother: 'Weka nafasi nyingine',
      quoting: 'Inatafuta nukuu yako…',
      creating: 'Inaunda uhifadhi…',
      paying: 'Inaanza malipo…',
      emptyPricing: 'Bei ya rejareja haipatikani bado. Tafadhali rudi baadaye.',
      retryPricing: 'Jaribu tena',
      quoteKept: 'Nukuu yako imehifadhiwa. Baada ya kuingia, tutakurudisha ili ukamilishe uhifadhi.',
      resumeTitle: 'Kamilisha uhifadhi wako',
      resumeBody: 'Una nukuu iliyohifadhiwa. Endelea kuongeza maelezo ya safari na unda uhifadhi.',
      resumeCta: 'Endelea uhifadhi',
      resumeReady: 'Karibu tena — nukuu yako iko tayari. Ongeza maelezo ya safari ili kuunda uhifadhi.',
      declarationsTitle: 'Masharti na tamko',
      termsAccept: 'Ninakubali masharti ya huduma ya GoLyt',
      personalEffects: 'Ninatamka mizigo ina vitu binafsi tu (hakuna marufuku)',
      termsRequired: 'Kubali masharti ili kuendelea.',
      personalEffectsRequired: 'Thibitisha tamko la vitu binafsi ili kuendelea.'
    },
    track: {
      title: 'Ufuatiliaji wa mzigo',
      lead: 'Fuatilia sasisho za ulinzi wenye muhuri kwa mizigo inayohamishwa tofauti kupitia shirika la ndege hadi hotelini. Weka msimbo wa mzigo na tokeni ya faragha kutoka ujumbe wa GoLyt au afisa.',
      code: 'Msimbo wa mzigo',
      token: 'Tokeni ya ufuatiliaji',
      submit: 'Onyesha hali',
      updated: 'Ilisasishwa mwisho',
      pickup: 'Uchukuaji',
      timeline: 'Ratiba ya ulinzi',
      openPage: 'Fungua ukurasa wa ufuatiliaji'
    },
    account: {
      title: 'Akaunti yako',
      leadGuest: 'Ingia kusimamia uhifadhi, au fungua akaunti bure kabla ya kuacha mizigo KIA.',
      leadSignedIn: 'Wasifu wako na uhifadhi wa korido — nukuu, malipo, KIA, kisha uwasilishaji hotelini Zanzibar.',
      signIn: 'Ingia',
      register: 'Jisajili',
      fullName: 'Jina kamili',
      email: 'Barua pepe',
      phone: 'Simu',
      password: 'Nenosiri',
      showPassword: 'Onyesha nenosiri',
      hidePassword: 'Ficha nenosiri',
      forgotPassword: 'Umesahau nenosiri',
      forgotEmail: 'Barua pepe kwa uwekaji upya',
      forgotHint: 'Tutakutumia msimbo mfupi kwa barua pepe hii.',
      forgotEmailTitle: 'Uwekaji upya kwa barua pepe',
      sendEmailCode: 'Tuma msimbo kwa barua pepe',
      sendingCode: 'Inatuma…',
      emailCode: 'Msimbo wa barua pepe',
      emailCodePlaceholder: 'Msimbo wa herufi 5',
      emailCodeHint: 'Weka msimbo kutoka barua pepe, kisha weka nenosiri jipya.',
      emailCodeRequired: 'Weka msimbo wa barua pepe kuendelea.',
      continueToPassword: 'Endelea',
      backToCode: 'Rudi kwenye msimbo wa barua pepe',
      newPassword: 'Nenosiri jipya',
      passwordRequirements: 'Mahitaji ya nenosiri',
      passwordUpdated: 'Nenosiri limesasishwa',
      setNewPassword: 'Weka nenosiri jipya',
      savingPassword: 'Inahifadhi…',
      resendEmail: 'Tuma barua pepe tena',
      nationality: 'Uraia',
      passport: 'Nambari ya pasipoti',
      createAccount: 'Unda akaunti',
      signOut: 'Toka',
      bookings: 'Uhifadhi wangu',
      bookingsCount: 'Uhifadhi {n}',
      noBookings: 'Hakuna uhifadhi bado.',
      noBookingsBody: 'Ukipanga na kulipia huduma ya GoLyt, maelezo ya safari yataonekana hapa.',
      bookCta: 'Book Luggage Transfer',
      bookAnotherCta: 'Weka nafasi nyingine',
      cancel: 'Ghairi uhifadhi',
      cancelling: 'Inaghairi…',
      depart: 'Ondoka',
      legKia: 'KIA',
      legZnz: 'ZNZ kuwasili',
      receipt: 'Maelezo ya safari',
      openNext: 'Imelipwa na iko wazi kwa maafisa wa KIA. Kabidhi mizigo Kilimanjaro — viungo vya ufuatiliaji vinakuja baada ya kupokelewa; uwasilishaji ni hotelini.',
      pendingPay: 'Inasubiri malipo yako. Kamilisha malipo kwenye Kitabu ili kufungua uhifadhi kwa maafisa.',
      trackCta: 'Fuatilia mzigo',
      status: {
        open: 'Wazi',
        pending_payment: 'Inasubiri malipo',
        cancelled: 'Imeghairiwa',
        completed: 'Imekamilika',
        closed: 'Imefungwa',
        paid: 'Imelipwa'
      }
    },
    support: {
      title: 'Msaada',
      lead: 'Wasiliana na GoLyt kuhusu uhifadhi, mzigo, au uchukuaji. Wasafiri walioingia hupata uzi wa faragha.',
      needAccountTitle: 'Ingia kwa tiketi',
      needAccount: 'Fungua au ingia kwenye akaunti yako ili kufungua tiketi ya msaada na kufuatilia majibu.',
      signInCta: 'Nenda akaunti',
      openTicket: 'Fungua tiketi',
      composeLead: 'Eleza unachohitaji. Jumuisha nambari ya uhifadhi ikiwa unayo.',
      sending: 'Inatuma…',
      sent: 'Tiketi imetumwa — tutafuatilia kwenye uzi huu.',
      yourTickets: 'Tiketi zako',
      noTickets: 'Hakuna tiketi bado.'
    },
    footer: {
      rights: 'GoLyt majaribio · Wewe KIA → Zanzibar · Mizigo kwa ndege · Ufuatiliaji',
      ops: 'Maafisa hutumia programu na koni ya GoLyt.',
      explore: 'Gundua',
      travel: 'Safari',
      company: 'Kampuni'
    },
    common: {
      select: 'Chagua…',
      error: 'Kuna hitilafu.',
      needQuote: 'Pata nukuu kwanza.'
    }
  }
}

export function createI18n(initial = 'en') {
  let lang = initial === 'sw' ? 'sw' : 'en'
  const listeners = new Set()

  return {
    get lang() {
      return lang
    },
    t() {
      return messages[lang]
    },
    setLang(next) {
      lang = next === 'sw' ? 'sw' : 'en'
      localStorage.setItem('golyt_lang', lang)
      listeners.forEach((fn) => fn(lang))
    },
    toggle() {
      this.setLang(lang === 'en' ? 'sw' : 'en')
    },
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    }
  }
}

export function loadSavedLang() {
  return localStorage.getItem('golyt_lang') === 'sw' ? 'sw' : 'en'
}
