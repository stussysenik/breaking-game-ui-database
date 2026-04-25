class CreateEvents < ActiveRecord::Migration[8.1]
  def change
    create_table :events do |t|
      t.string :name
      t.integer :year
      t.string :location
      t.string :event_type
      t.string :winner_handle
      t.string :youtube_playlist_id
      t.text :description

      t.timestamps
    end
  end
end
