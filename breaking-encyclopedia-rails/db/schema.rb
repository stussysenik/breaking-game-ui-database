# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_04_25_004316) do
  create_table "connections", force: :cascade do |t|
    t.string "connection_type"
    t.datetime "created_at", null: false
    t.string "event_name"
    t.string "from_handle"
    t.string "move_name"
    t.integer "strength"
    t.string "to_handle"
    t.datetime "updated_at", null: false
    t.integer "year"
  end

  create_table "dancers", force: :cascade do |t|
    t.text "bio"
    t.datetime "created_at", null: false
    t.string "crew"
    t.integer "era_end"
    t.integer "era_start"
    t.string "handle"
    t.boolean "is_legend"
    t.string "nationality"
    t.datetime "updated_at", null: false
  end

  create_table "events", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.text "description"
    t.string "event_type"
    t.string "location"
    t.string "name"
    t.datetime "updated_at", null: false
    t.string "winner_handle"
    t.integer "year"
    t.string "youtube_playlist_id"
  end

  create_table "moves", force: :cascade do |t|
    t.string "category"
    t.datetime "created_at", null: false
    t.text "description"
    t.integer "difficulty"
    t.string "inventor_handle"
    t.string "name"
    t.datetime "updated_at", null: false
    t.integer "year_invented"
    t.integer "youtube_end_sec"
    t.integer "youtube_start_sec"
    t.string "youtube_video_id"
  end
end
