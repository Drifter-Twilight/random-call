interface ModeEType {
  FILE_AND_FORM: string;
  NO_DATA: string;
}

interface CardStatus {
  STABLE: string;
  DEVELOPING: string;
  COMING_SOON: string;
}

interface CardNeedData {
    field: string[];
    required: boolean;
    probability?: boolean;
    default?: string[];
    regex?: RegExp;
  }

interface Card {
  status: CardStatus[keyof CardStatus];
  img: string;
  title: string;
  desc: string;
  color: string;
  needData: CardNeedData[];
  modeType: CardStatus[keyof CardStatus];
}