import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting CineHub database seeding...');

  // Clean existing data
  await prisma.auditLog.deleteMany();
  await prisma.verification.deleteMany();
  await prisma.aIRequest.deleteMany();
  await prisma.locationCostData.deleteMany();
  await prisma.report.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversationMember.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.scheduleTask.deleteMany();
  await prisma.budgetItem.deleteMany();
  await prisma.locationPlan.deleteMany();
  await prisma.equipmentItem.deleteMany();
  await prisma.crewBlueprint.deleteMany();
  await prisma.castBlueprint.deleteMany();
  await prisma.projectMember.deleteMany();
  await prisma.application.deleteMany();
  await prisma.opportunity.deleteMany();
  await prisma.project.deleteMany();
  await prisma.connection.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.save.deleteMany();
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.postMedia.deleteMany();
  await prisma.post.deleteMany();
  await prisma.credit.deleteMany();
  await prisma.portfolioItem.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  // 1. Create Users & Profiles
  const arjun = await prisma.user.create({
    data: {
      email: 'arjun.rao@cinehub.com',
      passwordHash,
      role: 'USER',
      profile: {
        create: {
          fullName: 'Arjun Rao',
          username: 'arjunrao_dir',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
          coverUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200',
          bio: 'Film Director & Screenwriter based in Hyderabad. Passionate about neo-noir thrillers and rooted human dramas.',
          primaryRole: 'Director',
          secondaryRoles: JSON.stringify(['Screenwriter', 'Story Writer']),
          skills: JSON.stringify(['Directing', 'Script Analysis', 'Visual Storytelling', 'Actor Workshops']),
          yearsOfExperience: 8,
          languages: JSON.stringify(['Telugu', 'English', 'Hindi']),
          genres: JSON.stringify(['Thriller', 'Action', 'Drama']),
          country: 'India',
          state: 'Telangana',
          city: 'Hyderabad',
          basedIn: 'Hyderabad',
          willingToWorkIn: JSON.stringify(['Hyderabad', 'Chennai', 'Mumbai', 'Bengaluru']),
          availability: 'AVAILABLE_NOW',
          lookingFor: JSON.stringify(['PROJECTS', 'COLLABORATORS']),
          isVerified: true,
          verificationBadge: 'VERIFIED_DIRECTOR',
          imdbUrl: 'https://imdb.com/name/nm1234567',
          experiences: {
            create: [
              {
                role: 'Lead Director',
                company: 'Deccan Frame Studios',
                startDate: '2019',
                endDate: 'Present',
                isCurrent: true,
                description: 'Directed 2 feature films and multiple high-budget commercial campaigns.'
              }
            ]
          },
          portfolioItems: {
            create: [
              {
                title: 'Shadows of Deccan',
                year: 2022,
                format: 'FEATURE_FILM',
                genre: 'Thriller',
                language: 'Telugu',
                userRole: 'Director & Screenwriter',
                description: 'An acclaimed neo-noir thriller set in the alleys of Old City Hyderabad.',
                thumbnail: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600',
                awards: JSON.stringify(['Best Director - Regional Film Awards 2022'])
              }
            ]
          },
          credits: {
            create: [
              { projectTitle: 'Shadows of Deccan', role: 'Director', year: 2022, format: 'Feature Film', verified: true }
            ]
          }
        }
      }
    },
    include: { profile: true }
  });

  const meera = await prisma.user.create({
    data: {
      email: 'meera.sharma@cinehub.com',
      passwordHash,
      role: 'USER',
      profile: {
        create: {
          fullName: 'Meera Sharma',
          username: 'meera_dop',
          avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
          coverUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200',
          bio: 'Cinematographer / DOP with 6+ years framing stories across India. Expert in high dynamic range digital cinema and anamorphic glass.',
          primaryRole: 'DOP / Cinematographer',
          secondaryRoles: JSON.stringify(['Camera Operator', 'Colorist']),
          skills: JSON.stringify(['ARRI Alexa', 'RED V-Raptor', 'Anamorphic Lenses', 'Gaffer Direction']),
          yearsOfExperience: 6,
          languages: JSON.stringify(['Hindi', 'English', 'Telugu']),
          genres: JSON.stringify(['Drama', 'Thriller', 'Romance']),
          country: 'India',
          state: 'Maharashtra',
          city: 'Mumbai',
          basedIn: 'Mumbai',
          willingToWorkIn: JSON.stringify(['Mumbai', 'Hyderabad', 'Goa', 'Chennai']),
          availability: 'AVAILABLE_NOW',
          lookingFor: JSON.stringify(['FREELANCE', 'PROJECTS']),
          isVerified: true,
          verificationBadge: 'VERIFIED_DOP',
          portfolioItems: {
            create: [
              {
                title: 'Monsoon Serenade',
                year: 2023,
                format: 'MUSIC_VIDEO',
                genre: 'Romance',
                language: 'Hindi',
                userRole: 'Director of Photography',
                description: 'Visually rich music video shot entirely on vintage anamorphic lenses.',
                thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600'
              }
            ]
          }
        }
      }
    },
    include: { profile: true }
  });

  const rahul = await prisma.user.create({
    data: {
      email: 'rahul.varma@cinehub.com',
      passwordHash,
      role: 'USER',
      profile: {
        create: {
          fullName: 'Rahul Varma',
          username: 'rahulvarma_producer',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
          coverUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200',
          bio: 'Producer & Line Producer at Varma Pictures. 10+ years executing feature films, web series, and international line productions.',
          primaryRole: 'Producer',
          secondaryRoles: JSON.stringify(['Line Producer', 'Production Manager']),
          skills: JSON.stringify(['Budget Estimation', 'Location Permits', 'Cast Agreements', 'Distribution']),
          yearsOfExperience: 10,
          languages: JSON.stringify(['Telugu', 'Tamil', 'English']),
          genres: JSON.stringify(['Action', 'Thriller', 'Short Film']),
          country: 'India',
          state: 'Telangana',
          city: 'Hyderabad',
          basedIn: 'Hyderabad',
          willingToWorkIn: JSON.stringify(['Hyderabad', 'Chennai', 'Bengaluru']),
          availability: 'AVAILABLE_NOW',
          lookingFor: JSON.stringify(['CASTING', 'CREW', 'PROJECTS']),
          isVerified: true,
          verificationBadge: 'VERIFIED_PRODUCER'
        }
      }
    },
    include: { profile: true }
  });

  const ananya = await prisma.user.create({
    data: {
      email: 'ananya.actor@cinehub.com',
      passwordHash,
      role: 'USER',
      profile: {
        create: {
          fullName: 'Ananya',
          username: 'ananya_actress',
          avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
          coverUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200',
          bio: 'Versatile film and theatre actress. Trained at National School of Drama workshops. Fluent in Telugu, Tamil & English.',
          primaryRole: 'Actress',
          secondaryRoles: JSON.stringify(['Character Artist', 'Dancer']),
          skills: JSON.stringify(['Method Acting', 'Classical Dance', 'Dialect Coaching', 'Action Choreography']),
          yearsOfExperience: 4,
          languages: JSON.stringify(['Telugu', 'Tamil', 'English']),
          genres: JSON.stringify(['Drama', 'Romance', 'Thriller']),
          country: 'India',
          state: 'Telangana',
          city: 'Hyderabad',
          basedIn: 'Hyderabad',
          willingToWorkIn: JSON.stringify(['Hyderabad', 'Chennai', 'Mumbai']),
          availability: 'AVAILABLE_NOW',
          lookingFor: JSON.stringify(['CASTING', 'COLLABORATORS']),
          isVerified: true,
          verificationBadge: 'VERIFIED_ACTOR'
        }
      }
    },
    include: { profile: true }
  });

  const admin = await prisma.user.create({
    data: {
      email: 'admin@cinehub.com',
      passwordHash,
      role: 'ADMIN',
      profile: {
        create: {
          fullName: 'CineHub Official Admin',
          username: 'cinehub_admin',
          avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
          bio: 'Official CineHub Platform Operations & Content Safety Team.',
          primaryRole: 'Casting Director',
          isVerified: true,
          verificationBadge: 'CINEHUB_OFFICIAL'
        }
      }
    }
  });

  console.log('✅ Users & Profiles created.');

  // 2. Connections & Follows
  await prisma.follow.create({
    data: { followerId: meera.id, followedId: arjun.id }
  });
  await prisma.follow.create({
    data: { followerId: ananya.id, followedId: arjun.id }
  });
  await prisma.follow.create({
    data: { followerId: arjun.id, followedId: rahul.id }
  });

  await prisma.connection.create({
    data: { senderId: arjun.id, receiverId: meera.id, status: 'ACCEPTED' }
  });
  await prisma.connection.create({
    data: { senderId: rahul.id, receiverId: arjun.id, status: 'ACCEPTED' }
  });

  // 3. Social Posts
  const post1 = await prisma.post.create({
    data: {
      authorId: arjun.id,
      content: 'Location scouting in Old City Hyderabad for our upcoming thriller project. The textures of these 100-year-old structures provide natural contrast for low-light anamorphic framing. 🎥🎬 #BehindTheScenes #Filmmaking #CineHub #LocationScout',
      hashtags: JSON.stringify(['BehindTheScenes', 'Filmmaking', 'CineHub', 'LocationScout']),
      likesCount: 24,
      commentsCount: 3,
      media: {
        create: [
          { url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800', type: 'IMAGE' }
        ]
      },
      comments: {
        create: [
          { authorId: meera.id, content: 'The ambient shadow falloff there looks incredible! Can’t wait to test the Cooke 35mm lens.' },
          { authorId: rahul.id, content: 'Location permits for this block are locked in! Let’s proceed with tech recce.' }
        ]
      }
    }
  });

  const post2 = await prisma.post.create({
    data: {
      authorId: meera.id,
      content: 'Camera package test day! Comparing high ISO noise profile between ARRI Alexa Mini LF and RED V-Raptor in neon-lit rain sequences. Which color science do you prefer for gritty thrillers? 🎞️ #Cinematography #CameraTest #ARRI #RED',
      hashtags: JSON.stringify(['Cinematography', 'CameraTest', 'ARRI', 'RED']),
      likesCount: 42,
      commentsCount: 5,
      media: {
        create: [
          { url: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800', type: 'IMAGE' }
        ]
      }
    }
  });

  console.log('✅ Posts created.');

  // 4. Sample Film Project (Film Playground)
  const project = await prisma.project.create({
    data: {
      ownerId: rahul.id,
      title: 'Untitled Telugu Thriller',
      logline: 'An investigative journalist in Hyderabad uncovers a syndicate operating beneath the city skyline, triggering a 48-hour race against time.',
      synopsis: 'Set across 30 days in Hyderabad and Vizag, this neo-noir thriller delves into corporate espionage and underground crime syndicates. When a whistleblower vanishes 12 hours before a major trial, journalist Vikram partners with a disgraced cop to follow a trail of coded transmissions.',
      genre: 'Thriller',
      language: 'Telugu',
      industry: 'Tollywood / Cinema',
      format: 'FEATURE_FILM',
      targetAudience: 'Youth & Action/Thriller Enthusiasts (18-40)',
      productionScale: 'Medium Scale (₹4Cr - ₹8Cr)',
      productionCompany: 'Varma Pictures',
      status: 'PRE_PRODUCTION',
      privacy: 'PUBLIC',
      expectedRelease: 'Summer 2027',
      posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800',
      scriptContent: 'EXT. OLD CITY STREET - NIGHT\nRain cascades down narrow cobblestone alleys. Heavy shadow masks the silhouette of a figure standing beneath a flickering streetlight...',
      members: {
        create: [
          { userId: rahul.id, role: 'Producer', permission: 'OWNER' },
          { userId: arjun.id, role: 'Director', permission: 'EDITOR' },
          { userId: meera.id, role: 'DOP', permission: 'CONTRIBUTOR' }
        ]
      },
      castBlueprint: {
        create: [
          {
            characterName: 'Vikram (Protagonist)',
            description: 'Intense 30-year-old investigative reporter with relentless tenacity.',
            ageRange: '28-35',
            roleType: 'MAIN',
            status: 'SEARCHING',
            budget: 2500000
          },
          {
            characterName: 'Maya (Whistleblower)',
            description: 'Sharp cyber-security analyst caught in conspiracy.',
            ageRange: '24-30',
            roleType: 'MAIN',
            status: 'CONFIRMED',
            actorId: ananya.id,
            actorName: 'Ananya',
            budget: 1500000
          }
        ]
      },
      crewBlueprint: {
        create: [
          { role: 'Director', countRequired: 1, status: 'CONFIRMED', crewId: arjun.id, crewName: 'Arjun Rao' },
          { role: 'DOP / Cinematographer', countRequired: 1, status: 'CONFIRMED', crewId: meera.id, crewName: 'Meera Sharma' },
          { role: 'Assistant Director', countRequired: 2, status: 'REQUIRED', budget: 300000 },
          { role: 'Lead Editor', countRequired: 1, status: 'REQUIRED', budget: 600000 }
        ]
      },
      equipmentPlan: {
        create: [
          { name: 'ARRI Alexa Mini LF Camera Package', category: 'CAMERA', quantity: 2, rentalOrOwned: 'RENT', estimatedCost: 450000, status: 'RESERVED' },
          { name: 'Cooke Anamorphic /i Prime Lens Set', category: 'CAMERA', quantity: 1, rentalOrOwned: 'RENT', estimatedCost: 300000, status: 'RESERVED' },
          { name: 'Aputure 1200d & Skypanel Lighting Setup', category: 'LIGHTING', quantity: 4, rentalOrOwned: 'RENT', estimatedCost: 180000, status: 'NEEDED' }
        ]
      },
      locationPlan: {
        create: [
          { name: 'Charminar Heritage Alley', city: 'Hyderabad', state: 'Telangana', country: 'India', isIndoor: false, shootingDays: 4, permitRequired: true, rentalEstimate: 120000, travelCost: 30000, accommodationCost: 40000, status: 'PERMITTED' },
          { name: 'Jubilee Hills Luxury Villa', city: 'Hyderabad', state: 'Telangana', country: 'India', isIndoor: true, shootingDays: 6, permitRequired: false, rentalEstimate: 180000, travelCost: 15000, accommodationCost: 0, status: 'SCOUTED' }
        ]
      },
      budgetItems: {
        create: [
          { category: 'CAST', description: 'Principal Cast Remuneration', estimatedCost: 4000000, actualCost: 3800000 },
          { category: 'CREW', description: 'Technical Crew & HOD Day Rates', estimatedCost: 3000000, actualCost: 2900000 },
          { category: 'LOCATIONS', description: 'Location Rentals & Permits', estimatedCost: 1200000, actualCost: 1100000 },
          { category: 'EQUIPMENT', description: 'Camera, Lighting & Sound Gear', estimatedCost: 1500000, actualCost: 1450000 },
          { category: 'POST_PRODUCTION', description: 'Editing, Color Grading & Sound Mix', estimatedCost: 1800000, actualCost: 0 }
        ]
      },
      scheduleTasks: {
        create: [
          { title: 'Script Lock & Table Read', category: 'PRE_PRODUCTION', assigneeName: 'Arjun Rao', startDate: new Date('2026-09-01'), endDate: new Date('2026-09-07'), status: 'COMPLETED' },
          { title: 'Location Tech Recce', category: 'PRE_PRODUCTION', assigneeName: 'Meera Sharma', startDate: new Date('2026-09-10'), endDate: new Date('2026-09-15'), status: 'IN_PROGRESS' },
          { title: 'Principal Photography Schedule Schedule A', category: 'PRODUCTION', assigneeName: 'Rahul Varma', startDate: new Date('2026-10-01'), endDate: new Date('2026-10-25'), status: 'PENDING' }
        ]
      }
    }
  });

  console.log('✅ Film Project created.');

  // 5. Recruitment Opportunities
  const opp1 = await prisma.opportunity.create({
    data: {
      ownerId: rahul.id,
      projectId: project.id,
      title: 'Lead Cinematographer / DOP Required for Action Thriller',
      roleRequired: 'DOP / Cinematographer',
      countRequired: 1,
      description: 'Looking for an experienced Cinematographer to helm visual direction for a high-intensity Telugu thriller. Must have experience with low-light night shoots and digital cinema rigs.',
      requiredSkills: JSON.stringify(['ARRI Alexa', 'Anamorphic Glass', 'Night Lighting', 'High-Speed Action']),
      experienceLevel: 'Experienced (5+ yrs)',
      genre: 'Thriller',
      language: 'Telugu',
      location: 'Hyderabad',
      budgetMin: 500000,
      budgetMax: 900000,
      currency: 'INR',
      isOpen: true
    }
  });

  const opp2 = await prisma.opportunity.create({
    data: {
      ownerId: arjun.id,
      projectId: project.id,
      title: 'Lead Editor with Action & Color Grading Expertise',
      roleRequired: 'Editor',
      countRequired: 1,
      description: 'Seeking a creative film editor skilled in Premiere/DaVinci Resolve to cut a multi-layered mystery thriller. Workflow includes raw ARRIRAW proxies and 4K finish.',
      requiredSkills: JSON.stringify(['DaVinci Resolve', 'Premiere Pro', 'Pacing', 'Sound Design Drafts']),
      experienceLevel: 'Experienced (5+ yrs)',
      genre: 'Thriller',
      language: 'Telugu',
      location: 'Hyderabad',
      budgetMin: 400000,
      budgetMax: 700000,
      currency: 'INR',
      isOpen: true
    }
  });

  // Application for opportunity
  await prisma.application.create({
    data: {
      opportunityId: opp1.id,
      applicantId: meera.id,
      expectedRemuneration: '₹7.5 Lakhs for 30 shooting days',
      coverMessage: 'Hi Rahul & Arjun! I loved your concept logline. Having shot "Monsoon Serenade" on vintage anamorphic lenses in low light, I would bring a distinct visual mood to this thriller.',
      status: 'SHORTLISTED'
    }
  });

  console.log('✅ Recruitment Opportunities & Applications created.');

  // 6. Historical Location Cost Data
  await prisma.locationCostData.createMany({
    data: [
      { city: 'Hyderabad', state: 'Telangana', country: 'India', category: 'LOCATION_RENTAL', itemName: 'Heritage Old City Streets', averageDailyCost: 35000, confidenceLevel: 'HIGH', verified: true },
      { city: 'Hyderabad', state: 'Telangana', country: 'India', category: 'EQUIPMENT', itemName: 'ARRI Alexa Mini Package Daily Rate', averageDailyCost: 25000, confidenceLevel: 'HIGH', verified: true },
      { city: 'Hyderabad', state: 'Telangana', country: 'India', category: 'LOCAL_CREW', itemName: 'Light & Grip Assistant Crew (10 pax)', averageDailyCost: 20000, confidenceLevel: 'VERIFIED', verified: true },
      { city: 'Mumbai', state: 'Maharashtra', country: 'India', category: 'LOCATION_RENTAL', itemName: 'Film City Studio Floor', averageDailyCost: 65000, confidenceLevel: 'HIGH', verified: true },
      { city: 'Mumbai', state: 'Maharashtra', country: 'India', category: 'EQUIPMENT', itemName: 'RED V-Raptor 8K Package Daily Rate', averageDailyCost: 30000, confidenceLevel: 'HIGH', verified: true }
    ]
  });

  console.log('✅ Historical Location Cost Data created.');

  console.log('🎉 Database seeding complete successfully!');
}

main()
  .catch(e => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
