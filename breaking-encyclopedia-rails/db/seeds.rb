# ============================================================================
# Seed Data — Red Bull BC One Legends & Foundational Breaking Culture
# ============================================================================

Dancer.create!([
  { handle: "Menno", nationality: "Netherlands", era_start: 2000, era_end: 0, crew: "Hustle Kidz, Red Bull BC One All Stars", is_legend: true, bio: "Three-time Red Bull BC One World Champion. Known for signature style and control." },
  { handle: "Phil Wizard", nationality: "Canada", era_start: 2010, era_end: 0, crew: "Now or Never, 7 Commandoz", is_legend: true, bio: "Red Bull BC One World Champion 2022. Known for intricate threads and freezes." },
  { handle: "Victor", nationality: "USA", era_start: 1995, era_end: 0, crew: "MF Kidz, Squadron", is_legend: true, bio: "Red Bull BC One World Champion 2015. Power moves master with explosive energy." },
  { handle: "Lil Zoo", nationality: "Morocco", era_start: 2004, era_end: 0, crew: "Lil Zoo Energy, El Mouwahidin", is_legend: true, bio: "Red Bull BC One World Champion 2019. Blends power and style with North African flavor." },
  { handle: "Hong 10", nationality: "South Korea", era_start: 2000, era_end: 0, crew: "Drifterz, 7 Commandoz", is_legend: true, bio: "Two-time Red Bull BC One World Champion. Pioneer of modern power move combinations." },
  { handle: "Shigekix", nationality: "Japan", era_start: 2012, era_end: 0, crew: "Foundnation, Body Carnival", is_legend: false, bio: "Olympic medalist. Known for speed and dynamic footwork." },
  { handle: "Ami", nationality: "Japan", era_start: 2010, era_end: 0, crew: "Good Foot", is_legend: true, bio: "Red Bull BC One World Champion 2018 and 2023. Dominant female competitor." },
  { handle: "Logistx", nationality: "USA", era_start: 2015, era_end: 0, crew: "Underground Flow", is_legend: false, bio: "Red Bull BC One World Champion 2021. Youngest champion at age 16." },
  { handle: "Issei", nationality: "Japan", era_start: 2008, era_end: 0, crew: "Foundnation", is_legend: true, bio: "Red Bull BC One World Champion 2016. Master of power move flow and transitions." },
  { handle: "Wing", nationality: "South Korea", era_start: 2002, era_end: 0, crew: "Jinjo Crew, 7 Commandoz", is_legend: true, bio: "Red Bull BC One World Champion 2008. Style master with impeccable musicality." }
])

Move.create!([
  { name: "Windmill", category: "power", inventor_handle: "unknown", year_invented: 1983, description: "Continuous rotational power move using back and shoulders as pivot.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 5 },
  { name: "Airflare", category: "power", inventor_handle: "unknown", year_invented: 1994, description: "Horizontal spinning power move with both hands leaving the ground.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 9 },
  { name: "Headspin", category: "power", inventor_handle: "unknown", year_invented: 1980, description: "Spinning on the head. One of the earliest power moves.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 4 },
  { name: "1990s", category: "power", inventor_handle: "unknown", year_invented: 1990, description: "One-handed spin on the back, named after the year.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 7 },
  { name: "Flare", category: "power", inventor_handle: "unknown", year_invented: 1984, description: "Legs swing in a circular motion while hands support.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 6 },
  { name: "Thread", category: "style", inventor_handle: "unknown", year_invented: 1995, description: "Weaving limbs through each other to create knot-like patterns.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 5 },
  { name: "Footwork 6-step", category: "footwork", inventor_handle: "unknown", year_invented: 1978, description: "The foundational footwork pattern of breaking.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 2 },
  { name: "Chair Freeze", category: "freeze", inventor_handle: "unknown", year_invented: 1982, description: "Balancing on one hand with legs hooked around the arm.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 4 },
  { name: "Baby Freeze", category: "freeze", inventor_handle: "unknown", year_invented: 1980, description: "Basic freeze position, head and hands form a tripod.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 2 },
  { name: "Hollowback", category: "freeze", inventor_handle: "unknown", year_invented: 1990, description: "Inverted freeze with back arched and feet touching the ground.", youtube_video_id: "", youtube_start_sec: 0, youtube_end_sec: 0, difficulty: 7 }
])

Event.create!([
  { name: "Red Bull BC One World Final 2023", year: 2023, location: "Paris, France", event_type: "bc_one", winner_handle: "Ami", youtube_playlist_id: "", description: "Ami won her second title." },
  { name: "Red Bull BC One World Final 2022", year: 2022, location: "New York, USA", event_type: "bc_one", winner_handle: "Phil Wizard", youtube_playlist_id: "", description: "Phil Wizard claimed his first title." },
  { name: "Red Bull BC One World Final 2021", year: 2021, location: "Moscow, Russia", event_type: "bc_one", winner_handle: "Logistx", youtube_playlist_id: "", description: "Logistx became the youngest champion." },
  { name: "Red Bull BC One World Final 2019", year: 2019, location: "Mumbai, India", event_type: "bc_one", winner_handle: "Lil Zoo", youtube_playlist_id: "", description: "Lil Zoo brought Moroccan flavor to the top." },
  { name: "Red Bull BC One World Final 2018", year: 2018, location: "Zurich, Switzerland", event_type: "bc_one", winner_handle: "Ami", youtube_playlist_id: "", description: "Ami became the first female champion." },
  { name: "Red Bull BC One World Final 2016", year: 2016, location: "Nagoya, Japan", event_type: "bc_one", winner_handle: "Issei", youtube_playlist_id: "", description: "Issei dominated with power flow." },
  { name: "Red Bull BC One World Final 2015", year: 2015, location: "Rome, Italy", event_type: "bc_one", winner_handle: "Victor", youtube_playlist_id: "", description: "Victor finally claimed the title." },
  { name: "Battle of the Year 1990", year: 1990, location: "Hanover, Germany", event_type: "boty", winner_handle: "unknown", youtube_playlist_id: "", description: "The first major international breaking competition." }
])

Connection.create!([
  { from_handle: "Hong 10", to_handle: "Phil Wizard", move_name: "Airflare", event_name: "Red Bull BC One World Final 2022", year: 2022, connection_type: "inspired_by", strength: 8 },
  { from_handle: "Victor", to_handle: "Issei", move_name: "Windmill", event_name: "Red Bull BC One World Final 2016", year: 2016, connection_type: "learned_from", strength: 7 },
  { from_handle: "Menno", to_handle: "Wing", move_name: "Thread", event_name: "Red Bull BC One World Final 2008", year: 2008, connection_type: "inspired_by", strength: 9 },
  { from_handle: "Lil Zoo", to_handle: "Hong 10", move_name: "1990s", event_name: "Red Bull BC One World Final 2019", year: 2019, connection_type: "learned_from", strength: 8 },
  { from_handle: "Shigekix", to_handle: "Issei", move_name: "Airflare", event_name: "Red Bull BC One World Final 2023", year: 2023, connection_type: "teaches", strength: 6 },
  { from_handle: "Ami", to_handle: "Logistx", move_name: "Footwork 6-step", event_name: "Red Bull BC One World Final 2021", year: 2021, connection_type: "battled", strength: 10 }
])

puts "Seeded #{Dancer.count} dancers, #{Move.count} moves, #{Event.count} events, #{Connection.count} connections"
