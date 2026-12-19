export type Quote = {
  text: string;
  textEn: string;
  author: string;
  source: string;
};

const reflections = [
  "Ölümü hatırlamak",
  "Zamanın akışını seyretmek",
  "Hiçliği düşünmek",
  "Geçiciliği kabul etmek",
  "Bir vedayı taşımak",
  "Yaşlanmanın izlerine bakmak",
  "Yitirilen bir günü anmak",
  "Adının unutulacağını bilmek",
  "Bir mezarın sessizliğinde durmak",
  "Son nefesi tahayyül etmek",
  "Sevdiğinin faniliğini kavramak",
  "Ömrün sınırlı olduğunu fark etmek",
  "Geçmişe dönme arzusunu bırakmak",
  "Bekleyişin içindeki ömrü görmek",
  "Doğanın döngüsünü izlemek",
  "Yarım kalan sözü hatırlamak",
  "Gençliğin uzaklaştığını sezmek",
  "Yılların yüzde bıraktığı çizgileri okumak",
  "Kaybolan anların ardından bakmak",
  "Ölüm korkusunu adlandırmak",
  "Bir ömrün muhasebesini yapmak",
  "Sonluluğun karşısında susmak",
  "Bir mumun sönüşünü izlemek",
  "Bir mevsimin çekilişini kabullenmek",
  "Yarın için kurulan planı sorgulamak",
  "Hatıranın da silinebileceğini bilmek",
  "Ömrü başkalarının ölçüsüyle tartmamak",
  "Yaşamın bize ait olmayan yanını görmek",
  "Bir kapının kapanışına kulak vermek",
  "Bugünün bir daha dönmeyeceğini anlamak",
];

const insights = [
  "bugünün geri gelmeyeceğini hatırlatır.",
  "ertelenen hayatı sessizce görünür kılar.",
  "geçiciliği kusur değil, değerin kaynağına dönüştürür.",
  "sonu değiştirmez; bugünkü seçimi aydınlatır.",
  "yitirmeyi önlemez; sevebilmenin cesaretini büyütür.",
  "zamanı uzatmaz; ona gösterilen dikkati derinleştirir.",
  "cevabı vermez; doğru soruyu içimizde uyandırır.",
  "geleceği garanti etmez; şimdiki ana yer açar.",
  "adımızı değil, dokunduğumuz hayatları kalıcı kılar.",
  "yaşamın kıymetini korkuyla değil, farkındalıkla ölçer.",
];

const reflectionsEn = [
  "Remembering death",
  "Watching time flow",
  "Considering nothingness",
  "Accepting impermanence",
  "Carrying a farewell",
  "Looking at the traces of aging",
  "Commemorating a lost day",
  "Knowing your name will be forgotten",
  "Pausing in the silence of a grave",
  "Imagining the final breath",
  "Understanding the mortality of the beloved",
  "Realizing that life is limited",
  "Leaving the desire to return to the past",
  "Seeing life within waiting",
  "Observing nature's cycle",
  "Remembering an unfinished word",
  "Sensing youth drifting away",
  "Reading the lines left by the years",
  "Looking after moments that have vanished",
  "Naming the fear of death",
  "Taking stock of a lifetime",
  "Remaining silent before finitude",
  "Watching a candle go out",
  "Accepting a season's departure",
  "Questioning plans made for tomorrow",
  "Knowing that memory can fade",
  "Not measuring life by others' standards",
  "Seeing the part of life that is not ours",
  "Listening to a door closing",
  "Understanding that today will never return",
];

const insightsEn = [
  "reminds us that today will never return.",
  "quietly reveals a life postponed.",
  "turns impermanence from a flaw into the source of value.",
  "does not change the end; it illuminates today's choice.",
  "does not prevent loss; it enlarges the courage to love.",
  "does not extend time; it deepens the attention we give it.",
  "offers no answer; it awakens the right question within us.",
  "does not guarantee the future; it makes room for the present.",
  "makes not our name, but the lives we touch, enduring.",
  "measures life's worth not through fear, but awareness.",
];

export const quotes: Quote[] = reflections.flatMap((reflection, reflectionIndex) =>
  insights.map((insight, insightIndex) => ({
    text: `${reflection}, ${insight}`,
    textEn: `${reflectionsEn[reflectionIndex]}, ${insightsEn[insightIndex]}`,
    author: "Ruhun Penceresi",
    source: "Özgün Türkçe aforizma; tarihsel alıntı değildir.",
  })),
);
