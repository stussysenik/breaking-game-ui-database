module Api
  class EventsController < ApplicationController
    def index
      events = Event.all
      events = events.where("name LIKE ? OR location LIKE ? OR description LIKE ?", "%#{params[:q]}%", "%#{params[:q]}%", "%#{params[:q]}%") if params[:q].present?
      events = events.where(year: params[:year_start]..params[:year_end]) if params[:year_start].present? && params[:year_end].present?
      events = events.order(year: :desc)
      render json: events
    end

    def show
      event = Event.find_by!(name: params[:id])
      render json: event
    end

    def create
      event = Event.new(event_params)
      if event.save
        render json: event, status: :created
      else
        render json: event.errors, status: :unprocessable_entity
      end
    end

    private

    def event_params
      params.require(:event).permit(:name, :year, :location, :event_type, :winner_handle, :youtube_playlist_id, :description)
    end
  end
end
