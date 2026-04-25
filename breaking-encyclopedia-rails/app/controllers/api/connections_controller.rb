module Api
  class ConnectionsController < ApplicationController
    def index
      connections = Connection.all
      connections = connections.where(from_handle: params[:from_handle]) if params[:from_handle].present?
      connections = connections.where(to_handle: params[:to_handle]) if params[:to_handle].present?
      connections = connections.where(move_name: params[:move_name]) if params[:move_name].present?
      render json: connections
    end

    def create
      connection = Connection.new(connection_params)
      if connection.save
        render json: connection, status: :created
      else
        render json: connection.errors, status: :unprocessable_entity
      end
    end

    private

    def connection_params
      params.require(:connection).permit(:from_handle, :to_handle, :move_name, :event_name, :year, :connection_type, :strength)
    end
  end
end
