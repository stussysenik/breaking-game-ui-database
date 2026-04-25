Rails.application.routes.draw do
  namespace :api do
    resources :dancers, only: [:index, :show, :create]
    resources :moves, only: [:index, :show, :create]
    resources :events, only: [:index, :show, :create]
    resources :connections, only: [:index, :create]
    get "search", to: "search#index"
    get "timeline", to: "events#index"
    get "dancers/:id/lineage", to: "dancers#show"
  end
end
