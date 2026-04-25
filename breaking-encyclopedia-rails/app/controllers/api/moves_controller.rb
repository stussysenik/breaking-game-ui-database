module Api
  class MovesController < ApplicationController
    def index
      moves = Move.all
      moves = moves.where("name LIKE ? OR category LIKE ? OR description LIKE ?", "%#{params[:q]}%", "%#{params[:q]}%", "%#{params[:q]}%") if params[:q].present?
      moves = moves.where(category: params[:category]) if params[:category].present?
      render json: moves
    end

    def show
      move = Move.find_by!(name: params[:id])
      render json: move
    end

    def create
      move = Move.new(move_params)
      if move.save
        render json: move, status: :created
      else
        render json: move.errors, status: :unprocessable_entity
      end
    end

    private

    def move_params
      params.require(:move).permit(:name, :category, :inventor_handle, :year_invented, :description, :youtube_video_id, :youtube_start_sec, :youtube_end_sec, :difficulty)
    end
  end
end
