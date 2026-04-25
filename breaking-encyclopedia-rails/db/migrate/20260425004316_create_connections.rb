class CreateConnections < ActiveRecord::Migration[8.1]
  def change
    create_table :connections do |t|
      t.string :from_handle
      t.string :to_handle
      t.string :move_name
      t.string :event_name
      t.integer :year
      t.string :connection_type
      t.integer :strength

      t.timestamps
    end
  end
end
