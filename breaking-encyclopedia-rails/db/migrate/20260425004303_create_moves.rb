class CreateMoves < ActiveRecord::Migration[8.1]
  def change
    create_table :moves do |t|
      t.string :name
      t.string :category
      t.string :inventor_handle
      t.integer :year_invented
      t.text :description
      t.string :youtube_video_id
      t.integer :youtube_start_sec
      t.integer :youtube_end_sec
      t.integer :difficulty

      t.timestamps
    end
  end
end
