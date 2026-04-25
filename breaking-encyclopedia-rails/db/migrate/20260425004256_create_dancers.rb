class CreateDancers < ActiveRecord::Migration[8.1]
  def change
    create_table :dancers do |t|
      t.string :handle
      t.string :nationality
      t.integer :era_start
      t.integer :era_end
      t.string :crew
      t.boolean :is_legend
      t.text :bio

      t.timestamps
    end
  end
end
