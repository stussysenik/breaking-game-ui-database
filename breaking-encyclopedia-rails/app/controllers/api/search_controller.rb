module Api
  class SearchController < ApplicationController
    def index
      q = params[:q].to_s.downcase

      dancers = Dancer.where("LOWER(handle) LIKE ? OR LOWER(nationality) LIKE ? OR LOWER(crew) LIKE ? OR LOWER(bio) LIKE ?", "%#{q}%", "%#{q}%", "%#{q}%", "%#{q}%")
      moves = Move.where("LOWER(name) LIKE ? OR LOWER(category) LIKE ? OR LOWER(description) LIKE ?", "%#{q}%", "%#{q}%", "%#{q}%")
      events = Event.where("LOWER(name) LIKE ? OR LOWER(location) LIKE ? OR LOWER(description) LIKE ?", "%#{q}%", "%#{q}%", "%#{q}%")

      render json: {
        dancers: dancers,
        moves: moves,
        events: events
      }
    end
  end
end
