import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { CustomType as $CustomType } from "./gleam.mjs";

export class Dancer extends $CustomType {
  constructor(handle, nationality, era_start, era_end, crew, is_legend, bio) {
    super();
    this.handle = handle;
    this.nationality = nationality;
    this.era_start = era_start;
    this.era_end = era_end;
    this.crew = crew;
    this.is_legend = is_legend;
    this.bio = bio;
  }
}
export const Dancer$Dancer = (handle, nationality, era_start, era_end, crew, is_legend, bio) =>
  new Dancer(handle, nationality, era_start, era_end, crew, is_legend, bio);
export const Dancer$isDancer = (value) => value instanceof Dancer;
export const Dancer$Dancer$handle = (value) => value.handle;
export const Dancer$Dancer$0 = (value) => value.handle;
export const Dancer$Dancer$nationality = (value) => value.nationality;
export const Dancer$Dancer$1 = (value) => value.nationality;
export const Dancer$Dancer$era_start = (value) => value.era_start;
export const Dancer$Dancer$2 = (value) => value.era_start;
export const Dancer$Dancer$era_end = (value) => value.era_end;
export const Dancer$Dancer$3 = (value) => value.era_end;
export const Dancer$Dancer$crew = (value) => value.crew;
export const Dancer$Dancer$4 = (value) => value.crew;
export const Dancer$Dancer$is_legend = (value) => value.is_legend;
export const Dancer$Dancer$5 = (value) => value.is_legend;
export const Dancer$Dancer$bio = (value) => value.bio;
export const Dancer$Dancer$6 = (value) => value.bio;

export class Move extends $CustomType {
  constructor(name, category, inventor_handle, year_invented, description, youtube_video_id, youtube_start_sec, youtube_end_sec, difficulty) {
    super();
    this.name = name;
    this.category = category;
    this.inventor_handle = inventor_handle;
    this.year_invented = year_invented;
    this.description = description;
    this.youtube_video_id = youtube_video_id;
    this.youtube_start_sec = youtube_start_sec;
    this.youtube_end_sec = youtube_end_sec;
    this.difficulty = difficulty;
  }
}
export const Move$Move = (name, category, inventor_handle, year_invented, description, youtube_video_id, youtube_start_sec, youtube_end_sec, difficulty) =>
  new Move(name,
  category,
  inventor_handle,
  year_invented,
  description,
  youtube_video_id,
  youtube_start_sec,
  youtube_end_sec,
  difficulty);
export const Move$isMove = (value) => value instanceof Move;
export const Move$Move$name = (value) => value.name;
export const Move$Move$0 = (value) => value.name;
export const Move$Move$category = (value) => value.category;
export const Move$Move$1 = (value) => value.category;
export const Move$Move$inventor_handle = (value) => value.inventor_handle;
export const Move$Move$2 = (value) => value.inventor_handle;
export const Move$Move$year_invented = (value) => value.year_invented;
export const Move$Move$3 = (value) => value.year_invented;
export const Move$Move$description = (value) => value.description;
export const Move$Move$4 = (value) => value.description;
export const Move$Move$youtube_video_id = (value) => value.youtube_video_id;
export const Move$Move$5 = (value) => value.youtube_video_id;
export const Move$Move$youtube_start_sec = (value) => value.youtube_start_sec;
export const Move$Move$6 = (value) => value.youtube_start_sec;
export const Move$Move$youtube_end_sec = (value) => value.youtube_end_sec;
export const Move$Move$7 = (value) => value.youtube_end_sec;
export const Move$Move$difficulty = (value) => value.difficulty;
export const Move$Move$8 = (value) => value.difficulty;

export class Power extends $CustomType {}
export const MoveCategory$Power = () => new Power();
export const MoveCategory$isPower = (value) => value instanceof Power;

export class Style extends $CustomType {}
export const MoveCategory$Style = () => new Style();
export const MoveCategory$isStyle = (value) => value instanceof Style;

export class Toprock extends $CustomType {}
export const MoveCategory$Toprock = () => new Toprock();
export const MoveCategory$isToprock = (value) => value instanceof Toprock;

export class Footwork extends $CustomType {}
export const MoveCategory$Footwork = () => new Footwork();
export const MoveCategory$isFootwork = (value) => value instanceof Footwork;

export class Freeze extends $CustomType {}
export const MoveCategory$Freeze = () => new Freeze();
export const MoveCategory$isFreeze = (value) => value instanceof Freeze;

export class Transition extends $CustomType {}
export const MoveCategory$Transition = () => new Transition();
export const MoveCategory$isTransition = (value) => value instanceof Transition;

export class Event extends $CustomType {
  constructor(name, year, location, event_type, winner_handle, youtube_playlist_id, description) {
    super();
    this.name = name;
    this.year = year;
    this.location = location;
    this.event_type = event_type;
    this.winner_handle = winner_handle;
    this.youtube_playlist_id = youtube_playlist_id;
    this.description = description;
  }
}
export const Event$Event = (name, year, location, event_type, winner_handle, youtube_playlist_id, description) =>
  new Event(name,
  year,
  location,
  event_type,
  winner_handle,
  youtube_playlist_id,
  description);
export const Event$isEvent = (value) => value instanceof Event;
export const Event$Event$name = (value) => value.name;
export const Event$Event$0 = (value) => value.name;
export const Event$Event$year = (value) => value.year;
export const Event$Event$1 = (value) => value.year;
export const Event$Event$location = (value) => value.location;
export const Event$Event$2 = (value) => value.location;
export const Event$Event$event_type = (value) => value.event_type;
export const Event$Event$3 = (value) => value.event_type;
export const Event$Event$winner_handle = (value) => value.winner_handle;
export const Event$Event$4 = (value) => value.winner_handle;
export const Event$Event$youtube_playlist_id = (value) =>
  value.youtube_playlist_id;
export const Event$Event$5 = (value) => value.youtube_playlist_id;
export const Event$Event$description = (value) => value.description;
export const Event$Event$6 = (value) => value.description;

export class BcOne extends $CustomType {}
export const EventType$BcOne = () => new BcOne();
export const EventType$isBcOne = (value) => value instanceof BcOne;

export class Boty extends $CustomType {}
export const EventType$Boty = () => new Boty();
export const EventType$isBoty = (value) => value instanceof Boty;

export class Ibe extends $CustomType {}
export const EventType$Ibe = () => new Ibe();
export const EventType$isIbe = (value) => value instanceof Ibe;

export class FreestyleSession extends $CustomType {}
export const EventType$FreestyleSession = () => new FreestyleSession();
export const EventType$isFreestyleSession = (value) =>
  value instanceof FreestyleSession;

export class Jam extends $CustomType {}
export const EventType$Jam = () => new Jam();
export const EventType$isJam = (value) => value instanceof Jam;

export class Connection extends $CustomType {
  constructor(from_handle, to_handle, move_name, event_name, year, connection_type, strength) {
    super();
    this.from_handle = from_handle;
    this.to_handle = to_handle;
    this.move_name = move_name;
    this.event_name = event_name;
    this.year = year;
    this.connection_type = connection_type;
    this.strength = strength;
  }
}
export const Connection$Connection = (from_handle, to_handle, move_name, event_name, year, connection_type, strength) =>
  new Connection(from_handle,
  to_handle,
  move_name,
  event_name,
  year,
  connection_type,
  strength);
export const Connection$isConnection = (value) => value instanceof Connection;
export const Connection$Connection$from_handle = (value) => value.from_handle;
export const Connection$Connection$0 = (value) => value.from_handle;
export const Connection$Connection$to_handle = (value) => value.to_handle;
export const Connection$Connection$1 = (value) => value.to_handle;
export const Connection$Connection$move_name = (value) => value.move_name;
export const Connection$Connection$2 = (value) => value.move_name;
export const Connection$Connection$event_name = (value) => value.event_name;
export const Connection$Connection$3 = (value) => value.event_name;
export const Connection$Connection$year = (value) => value.year;
export const Connection$Connection$4 = (value) => value.year;
export const Connection$Connection$connection_type = (value) =>
  value.connection_type;
export const Connection$Connection$5 = (value) => value.connection_type;
export const Connection$Connection$strength = (value) => value.strength;
export const Connection$Connection$6 = (value) => value.strength;

export class LearnedFrom extends $CustomType {}
export const ConnectionType$LearnedFrom = () => new LearnedFrom();
export const ConnectionType$isLearnedFrom = (value) =>
  value instanceof LearnedFrom;

export class InspiredBy extends $CustomType {}
export const ConnectionType$InspiredBy = () => new InspiredBy();
export const ConnectionType$isInspiredBy = (value) =>
  value instanceof InspiredBy;

export class Battled extends $CustomType {}
export const ConnectionType$Battled = () => new Battled();
export const ConnectionType$isBattled = (value) => value instanceof Battled;

export class Teaches extends $CustomType {}
export const ConnectionType$Teaches = () => new Teaches();
export const ConnectionType$isTeaches = (value) => value instanceof Teaches;

export class Invented extends $CustomType {}
export const ConnectionType$Invented = () => new Invented();
export const ConnectionType$isInvented = (value) => value instanceof Invented;

export class Channel extends $CustomType {
  constructor(name, description, items) {
    super();
    this.name = name;
    this.description = description;
    this.items = items;
  }
}
export const Channel$Channel = (name, description, items) =>
  new Channel(name, description, items);
export const Channel$isChannel = (value) => value instanceof Channel;
export const Channel$Channel$name = (value) => value.name;
export const Channel$Channel$0 = (value) => value.name;
export const Channel$Channel$description = (value) => value.description;
export const Channel$Channel$1 = (value) => value.description;
export const Channel$Channel$items = (value) => value.items;
export const Channel$Channel$2 = (value) => value.items;

export class ChannelItem extends $CustomType {
  constructor(item_type, item_key) {
    super();
    this.item_type = item_type;
    this.item_key = item_key;
  }
}
export const ChannelItem$ChannelItem = (item_type, item_key) =>
  new ChannelItem(item_type, item_key);
export const ChannelItem$isChannelItem = (value) =>
  value instanceof ChannelItem;
export const ChannelItem$ChannelItem$item_type = (value) => value.item_type;
export const ChannelItem$ChannelItem$0 = (value) => value.item_type;
export const ChannelItem$ChannelItem$item_key = (value) => value.item_key;
export const ChannelItem$ChannelItem$1 = (value) => value.item_key;

export class DancerEntity extends $CustomType {}
export const EntityType$DancerEntity = () => new DancerEntity();
export const EntityType$isDancerEntity = (value) =>
  value instanceof DancerEntity;

export class MoveEntity extends $CustomType {}
export const EntityType$MoveEntity = () => new MoveEntity();
export const EntityType$isMoveEntity = (value) => value instanceof MoveEntity;

export class EventEntity extends $CustomType {}
export const EntityType$EventEntity = () => new EventEntity();
export const EntityType$isEventEntity = (value) => value instanceof EventEntity;

export class ConnectionEntity extends $CustomType {}
export const EntityType$ConnectionEntity = () => new ConnectionEntity();
export const EntityType$isConnectionEntity = (value) =>
  value instanceof ConnectionEntity;

export class GridView extends $CustomType {}
export const View$GridView = () => new GridView();
export const View$isGridView = (value) => value instanceof GridView;

export class TimelineView extends $CustomType {}
export const View$TimelineView = () => new TimelineView();
export const View$isTimelineView = (value) => value instanceof TimelineView;

export class ChannelView extends $CustomType {}
export const View$ChannelView = () => new ChannelView();
export const View$isChannelView = (value) => value instanceof ChannelView;

export class LightTheme extends $CustomType {}
export const Theme$LightTheme = () => new LightTheme();
export const Theme$isLightTheme = (value) => value instanceof LightTheme;

export class DarkTheme extends $CustomType {}
export const Theme$DarkTheme = () => new DarkTheme();
export const Theme$isDarkTheme = (value) => value instanceof DarkTheme;

export class AllEntities extends $CustomType {}
export const GridFilter$AllEntities = () => new AllEntities();
export const GridFilter$isAllEntities = (value) => value instanceof AllEntities;

export class DancersOnly extends $CustomType {}
export const GridFilter$DancersOnly = () => new DancersOnly();
export const GridFilter$isDancersOnly = (value) => value instanceof DancersOnly;

export class MovesOnly extends $CustomType {}
export const GridFilter$MovesOnly = () => new MovesOnly();
export const GridFilter$isMovesOnly = (value) => value instanceof MovesOnly;

export class EventsOnly extends $CustomType {}
export const GridFilter$EventsOnly = () => new EventsOnly();
export const GridFilter$isEventsOnly = (value) => value instanceof EventsOnly;

export class Model extends $CustomType {
  constructor(theme, view, grid_filter, search_query, active_nationality, active_category, selected_dancer, selected_pass_move, selected_pass_target, timeline_start, timeline_end, dancers, moves, events, connections, channels, is_loading, api_error, use_static_data) {
    super();
    this.theme = theme;
    this.view = view;
    this.grid_filter = grid_filter;
    this.search_query = search_query;
    this.active_nationality = active_nationality;
    this.active_category = active_category;
    this.selected_dancer = selected_dancer;
    this.selected_pass_move = selected_pass_move;
    this.selected_pass_target = selected_pass_target;
    this.timeline_start = timeline_start;
    this.timeline_end = timeline_end;
    this.dancers = dancers;
    this.moves = moves;
    this.events = events;
    this.connections = connections;
    this.channels = channels;
    this.is_loading = is_loading;
    this.api_error = api_error;
    this.use_static_data = use_static_data;
  }
}
export const Model$Model = (theme, view, grid_filter, search_query, active_nationality, active_category, selected_dancer, selected_pass_move, selected_pass_target, timeline_start, timeline_end, dancers, moves, events, connections, channels, is_loading, api_error, use_static_data) =>
  new Model(theme,
  view,
  grid_filter,
  search_query,
  active_nationality,
  active_category,
  selected_dancer,
  selected_pass_move,
  selected_pass_target,
  timeline_start,
  timeline_end,
  dancers,
  moves,
  events,
  connections,
  channels,
  is_loading,
  api_error,
  use_static_data);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$theme = (value) => value.theme;
export const Model$Model$0 = (value) => value.theme;
export const Model$Model$view = (value) => value.view;
export const Model$Model$1 = (value) => value.view;
export const Model$Model$grid_filter = (value) => value.grid_filter;
export const Model$Model$2 = (value) => value.grid_filter;
export const Model$Model$search_query = (value) => value.search_query;
export const Model$Model$3 = (value) => value.search_query;
export const Model$Model$active_nationality = (value) =>
  value.active_nationality;
export const Model$Model$4 = (value) => value.active_nationality;
export const Model$Model$active_category = (value) => value.active_category;
export const Model$Model$5 = (value) => value.active_category;
export const Model$Model$selected_dancer = (value) => value.selected_dancer;
export const Model$Model$6 = (value) => value.selected_dancer;
export const Model$Model$selected_pass_move = (value) =>
  value.selected_pass_move;
export const Model$Model$7 = (value) => value.selected_pass_move;
export const Model$Model$selected_pass_target = (value) =>
  value.selected_pass_target;
export const Model$Model$8 = (value) => value.selected_pass_target;
export const Model$Model$timeline_start = (value) => value.timeline_start;
export const Model$Model$9 = (value) => value.timeline_start;
export const Model$Model$timeline_end = (value) => value.timeline_end;
export const Model$Model$10 = (value) => value.timeline_end;
export const Model$Model$dancers = (value) => value.dancers;
export const Model$Model$11 = (value) => value.dancers;
export const Model$Model$moves = (value) => value.moves;
export const Model$Model$12 = (value) => value.moves;
export const Model$Model$events = (value) => value.events;
export const Model$Model$13 = (value) => value.events;
export const Model$Model$connections = (value) => value.connections;
export const Model$Model$14 = (value) => value.connections;
export const Model$Model$channels = (value) => value.channels;
export const Model$Model$15 = (value) => value.channels;
export const Model$Model$is_loading = (value) => value.is_loading;
export const Model$Model$16 = (value) => value.is_loading;
export const Model$Model$api_error = (value) => value.api_error;
export const Model$Model$17 = (value) => value.api_error;
export const Model$Model$use_static_data = (value) => value.use_static_data;
export const Model$Model$18 = (value) => value.use_static_data;

export class UserClickedTheme extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserClickedTheme = ($0) => new UserClickedTheme($0);
export const Msg$isUserClickedTheme = (value) =>
  value instanceof UserClickedTheme;
export const Msg$UserClickedTheme$0 = (value) => value[0];

export class UserClickedView extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserClickedView = ($0) => new UserClickedView($0);
export const Msg$isUserClickedView = (value) =>
  value instanceof UserClickedView;
export const Msg$UserClickedView$0 = (value) => value[0];

export class UserClickedGridFilter extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserClickedGridFilter = ($0) => new UserClickedGridFilter($0);
export const Msg$isUserClickedGridFilter = (value) =>
  value instanceof UserClickedGridFilter;
export const Msg$UserClickedGridFilter$0 = (value) => value[0];

export class UserTypedSearch extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserTypedSearch = ($0) => new UserTypedSearch($0);
export const Msg$isUserTypedSearch = (value) =>
  value instanceof UserTypedSearch;
export const Msg$UserTypedSearch$0 = (value) => value[0];

export class UserClickedNationality extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserClickedNationality = ($0) =>
  new UserClickedNationality($0);
export const Msg$isUserClickedNationality = (value) =>
  value instanceof UserClickedNationality;
export const Msg$UserClickedNationality$0 = (value) => value[0];

export class UserClickedCategory extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserClickedCategory = ($0) => new UserClickedCategory($0);
export const Msg$isUserClickedCategory = (value) =>
  value instanceof UserClickedCategory;
export const Msg$UserClickedCategory$0 = (value) => value[0];

export class UserClickedDancer extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserClickedDancer = ($0) => new UserClickedDancer($0);
export const Msg$isUserClickedDancer = (value) =>
  value instanceof UserClickedDancer;
export const Msg$UserClickedDancer$0 = (value) => value[0];

export class UserClosedModal extends $CustomType {}
export const Msg$UserClosedModal = () => new UserClosedModal();
export const Msg$isUserClosedModal = (value) =>
  value instanceof UserClosedModal;

export class UserSelectedPassMove extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserSelectedPassMove = ($0) => new UserSelectedPassMove($0);
export const Msg$isUserSelectedPassMove = (value) =>
  value instanceof UserSelectedPassMove;
export const Msg$UserSelectedPassMove$0 = (value) => value[0];

export class UserSelectedPassTarget extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserSelectedPassTarget = ($0) =>
  new UserSelectedPassTarget($0);
export const Msg$isUserSelectedPassTarget = (value) =>
  value instanceof UserSelectedPassTarget;
export const Msg$UserSelectedPassTarget$0 = (value) => value[0];

export class UserChangedTimelineStart extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserChangedTimelineStart = ($0) =>
  new UserChangedTimelineStart($0);
export const Msg$isUserChangedTimelineStart = (value) =>
  value instanceof UserChangedTimelineStart;
export const Msg$UserChangedTimelineStart$0 = (value) => value[0];

export class UserChangedTimelineEnd extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$UserChangedTimelineEnd = ($0) =>
  new UserChangedTimelineEnd($0);
export const Msg$isUserChangedTimelineEnd = (value) =>
  value instanceof UserChangedTimelineEnd;
export const Msg$UserChangedTimelineEnd$0 = (value) => value[0];

export class UserPassedMove extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$UserPassedMove = ($0, $1) => new UserPassedMove($0, $1);
export const Msg$isUserPassedMove = (value) => value instanceof UserPassedMove;
export const Msg$UserPassedMove$0 = (value) => value[0];
export const Msg$UserPassedMove$1 = (value) => value[1];

export class ApiDancersLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiDancersLoaded = ($0) => new ApiDancersLoaded($0);
export const Msg$isApiDancersLoaded = (value) =>
  value instanceof ApiDancersLoaded;
export const Msg$ApiDancersLoaded$0 = (value) => value[0];

export class ApiMovesLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiMovesLoaded = ($0) => new ApiMovesLoaded($0);
export const Msg$isApiMovesLoaded = (value) => value instanceof ApiMovesLoaded;
export const Msg$ApiMovesLoaded$0 = (value) => value[0];

export class ApiEventsLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiEventsLoaded = ($0) => new ApiEventsLoaded($0);
export const Msg$isApiEventsLoaded = (value) =>
  value instanceof ApiEventsLoaded;
export const Msg$ApiEventsLoaded$0 = (value) => value[0];

export class ApiConnectionsLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiConnectionsLoaded = ($0) => new ApiConnectionsLoaded($0);
export const Msg$isApiConnectionsLoaded = (value) =>
  value instanceof ApiConnectionsLoaded;
export const Msg$ApiConnectionsLoaded$0 = (value) => value[0];

export class ApiLoadFailed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiLoadFailed = ($0) => new ApiLoadFailed($0);
export const Msg$isApiLoadFailed = (value) => value instanceof ApiLoadFailed;
export const Msg$ApiLoadFailed$0 = (value) => value[0];

export class UseStaticData extends $CustomType {}
export const Msg$UseStaticData = () => new UseStaticData();
export const Msg$isUseStaticData = (value) => value instanceof UseStaticData;

export class NoOp extends $CustomType {}
export const Msg$NoOp = () => new NoOp();
export const Msg$isNoOp = (value) => value instanceof NoOp;
