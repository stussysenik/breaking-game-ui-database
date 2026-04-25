module Api
  class DancersController < ApplicationController
    def index
      dancers = Dancer.all
      dancers = dancers.where("handle LIKE ? OR nationality LIKE ? OR crew LIKE ? OR bio LIKE ?", "%#{params[:q]}%", "%#{params[:q]}%", "%#{params[:q]}%", "%#{params[:q]}%") if params[:q].present?
      dancers = dancers.where(nationality: params[:nationality]) if params[:nationality].present?
      render json: dancers
    end

    def show
      dancer = Dancer.find_by!(handle: params[:id])
      render json: dancer.as_json.merge(
        incoming_connections: Connection.where(to_handle: dancer.handle),
        outgoing_connections: Connection.where(from_handle: dancer.handle)
      )
    end

    def create
      dancer = Dancer.new(dancer_params)
      if dancer.save
        render json: dancer, status: :created
      else
        render json: dancer.errors, status: :unprocessable_entity
      end
    end

    private

    def dancer_params
      params.require(:dancer).permit(:handle, :nationality, :era_start, :era_end, :crew, :is_legend, :bio)
    end
  end
end
