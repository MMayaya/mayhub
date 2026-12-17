window.MayGrade9Term2Content = (() => {
    const definitions = [
        ['Equitable trading relations', 'Trade relationships that are fair to the countries involved and allow both to benefit.'],
        ['Exports', 'Goods a country sells to other countries.'],
        ['Imports', 'Goods a country buys from other countries.'],
        ['Mineral exports', 'Mineral products, such as coal or platinum, that are sold overseas.'],
        ['Manufactured exports', 'Products made or processed before they are sold to buyers abroad.'],
        ['Balance of trade', 'A comparison of the total value of what a country sells abroad with the total value of what it buys from abroad.'],
        ['Trade deficit', 'A situation in which a country spends more on imports than it earns from exports.'],
        ['Terms of trade', 'A comparison between the prices a country receives for its exports and the prices it pays for its imports.'],
        ['Free trade agreement', 'An agreement between countries to reduce or remove tariffs and other barriers to trade.'],
        ['Tariff', 'A tax charged on an imported product.'],
        ['Import quota', 'A limit on how much of a product may be brought into a country.'],
        ['Trade barrier', 'A measure that makes it harder for countries to trade with each other.'],
        ['Alternative development', 'A way to improve living conditions or create opportunities through approaches such as smaller, sustainable projects.'],
        ['Community-based development', 'Development planned with local people to address the needs of their community.'],
        ['Community empowerment', 'Giving local people more control over decisions that affect how their community develops.'],
        ['Cooperative', 'A group that works together for shared benefit, such as by making and selling goods.'],
        ['Sustainable development', 'Meeting present needs while protecting the ability of future generations to meet theirs.'],
        ['Economic sustainability', 'Keeping a project financially viable over the long term.'],
        ['Social sustainability', 'Supporting people’s well-being and culture as development takes place.'],
        ['Environmental sustainability', 'Protecting natural resources so that development can continue over time.']
    ];

    const terms = [
        ['South Africa', 'Which country is the lesson’s example of a mineral exporter that imports oil?'],
        ['1994', 'Which year is the starting point for the lesson’s account of South Africa signing many trade agreements?'],
        ['Gold', 'Which exported metal is used in the example where its price rises faster than the price of imported oil?'],
        ['Wool', 'Fruit and wine are two agricultural exports listed. Which export from sheep completes that group?'],
        ['Canned food', 'Which export is listed under manufactured products alongside cars even though its ingredients can come from farms?'],
        ['Machinery', 'Which listed import could provide equipment for production?'],
        ['Chemicals', 'Alongside oil and machinery, what other category of goods does the lesson list as an import?'],
        ['Equal values', 'What relationship holds between imports and exports when the two totals match exactly?'],
        ['Competition', 'Which idea from the import–export diagram is illustrated when foreign and local sellers try to attract the same customers?'],
        ['High costs', 'The lesson mentions pollution as a problem with relying on industrialisation. What financial problem is listed with it?'],
        ['Local residents', 'Whose participation makes the planning of a community project locally led?'],
        ['Sewing', 'Which practical skill do the women in the lesson’s cooperative example use to make goods for sale?'],
        ['Market access', 'What opportunity improves when a programme links producers in a remote village to places where they can sell their goods?'],
        ['Unemployment', 'What problem describes people in an area being without work when they need it?'],
        ['Education', 'Which benefit linked to rising household income concerns learning?'],
        ['Debt', 'What financial burden can build up if a project borrows excessively?'],
        ['Future generations', 'Which people should be able to meet their own needs after today’s development decisions have been made?'],
        ['Traditions', 'What established community practices does the lesson say can change under rapid development?'],
        ['Cultural identity', 'What sense of belonging connected to a community’s culture could be lost if change is poorly managed?'],
        ['Resource depletion', 'What happens to a supply of natural resources when continued use leaves less and less available?']
    ];

    const spinChoice = [
        ['In which list do all three goods appear among South Africa’s mineral exports?', 'Coal, iron and platinum', 'Coal, wine and platinum', 'Fruit, iron and platinum', 'Coal, iron and wool'],
        ['A shipment of South African cars is sold overseas. Which account records its value for South Africa?', 'Manufactured exports', 'Agricultural exports', 'Manufactured imports', 'Mineral exports'],
        ['A country sells goods worth R80 million abroad and buys goods worth R65 million. What is its trade position?', 'Exports exceed imports by R15 million', 'Imports exceed exports by R15 million', 'Exports exceed imports by R145 million', 'The totals are balanced'],
        ['Which change could increase earnings from a fixed quantity of exported gold?', 'A higher selling price for each unit of gold', 'A lower selling price for each unit of gold', 'More units of oil bought at the same price', 'A higher price for each unit of imported oil'],
        ['Two countries lower taxes on each other’s goods. Which immediate change illustrates what their agreement is meant to do?', 'Those goods face fewer costs at the border', 'Importers get a lower quantity limit', 'The countries must import equal amounts', 'Local buyers have to stop buying foreign goods'],
        ['A rule caps clothing imports at 10,000 items. Which figure would customs need to track to apply the rule?', 'Number of imported items', 'Price per imported item', 'Number of locally made items', 'Total value of clothing exports'],
        ['When cheaper imported clothes are limited, which group does the example say could be protected from job losses?', 'Workers at local clothing factories', 'Employees selling imported oil', 'Workers in fruit-export packing sheds', 'Staff arranging agricultural exports'],
        ['Which project best illustrates smaller-scale development in the lesson?', 'A local sewing cooperative that sells what it makes', 'A large factory that leaves planning to outside owners', 'A mineral export deal between national governments', 'A programme that only changes import taxes'],
        ['Which action gives residents a voice before a project gets under way?', 'Have them help choose the project and set its goals', 'Ask them to buy its products after it opens', 'Tell them the budget after plans are approved', 'Invite them to watch the opening ceremony'],
        ['How are the women in the sewing example organised to make and sell goods?', 'They work together in a cooperative', 'Each works alone for a different employer', 'They work in a government office that manages imports', 'They are employed by a foreign oil supplier'],
        ['A village has residents ready to work, but it is far from buyers. Which change addresses the second problem directly?', 'Connect village producers to markets', 'Count how many residents are looking for work', 'Study how skills are taught in the village', 'Estimate how much debt a business could take on'],
        ['Which pattern shows that a single enterprise has helped the wider community?', 'Its activity creates opportunities for other residents', 'Its owner earns more and keeps the gain within the business', 'Its records show the same sales with more borrowing', 'The owner attends planning meetings without involving anyone else'],
        ['Which project shows care for both current and future needs?', 'Earn income today while keeping resources available for later use', 'Use up the available resources to earn as much as possible today', 'Consider future use only after supplies run out', 'Keep borrowing so all short-term costs are covered'],
        ['At the end of several years, a project still earns more than it costs to run. Which dimension does this evidence support?', 'Economic sustainability', 'Environmental sustainability', 'Social sustainability', 'Equitable trading relations'],
        ['Which change deals most directly with a social risk of rapid development?', 'Involve the community in decisions about protecting its cultural practices', 'Lower tariffs on imported machinery', 'Change the payment terms on a loan', 'Limit how much of a natural resource is used'],
        ['Which warning sign is most directly environmental?', 'The resources a project relies on are being used up', 'The project has to borrow again to pay its bills', 'Residents feel their cultural identity is being lost', 'Buyers are still far away'],
        ['The PDF’s sustainability diagram includes social equity and environmental protection. Which third part completes the diagram?', 'Economic viability', 'Free trade', 'Rural employment', 'Export earnings'],
        ['One country’s exports earn more overall, but there is no information about its imports. What else is needed to judge the trade balance?', 'The total value of its imports over the same period', 'The number of export products it sells', 'The location of its largest factory', 'The total number of workers in export firms'],
        ['Which choice would best support a fair trading relationship?', 'Both countries gain from the agreed terms', 'The larger economy keeps all the gains', 'One country’s sales grow because the other must buy more than it can afford', 'The gains for one side are left out of the discussion'],
        ['Which combination evaluates the main development opportunities in the lesson?', 'Mutual benefits from trade, local say in projects and long-term care for resources', 'Equal numbers of imports and exports, plans set entirely outside the community and rapid borrowing', 'Higher tariffs, larger factories and short-term use of resources', 'Unrestricted imports, one export market and no planning for future costs']
    ];

    const trueFalse = [
        ['Both trading partners can gain from a fair trading relationship.', true, 'The lesson describes mutual benefit as a goal of equitable trade.'],
        ['The lesson lists wine among the goods South Africa buys from abroad.', false, 'Wine is listed as an agricultural export.'],
        ['A shipment of South African platinum sold abroad contributes to export earnings.', true, 'Platinum is listed among mineral exports.'],
        ['When export and import values are equal, a country has spent more on imports than it earned from exports.', false, 'The two amounts match. A deficit occurs only when import value is higher.'],
        ['A higher price for imported oil can matter when assessing South Africa’s terms of trade.', true, 'The comparison considers import prices as well as export prices.'],
        ['A free trade agreement is designed to raise trade barriers between partners.', false, 'Such agreements aim to reduce or remove barriers.'],
        ['An import quota may be used to protect a local industry.', true, 'Limiting imports can reduce pressure on local producers and jobs.'],
        ['An import tariff sets the maximum number of units that can enter the country.', false, 'A tariff changes the cost of importing. A quota limits the quantity.'],
        ['The PDF identifies pollution as a possible cost of industrialisation.', true, 'It lists pollution and high costs when discussing alternatives.'],
        ['A community-based project requires local people to leave all decisions to outsiders.', false, 'Local people take part in planning and deciding what the community needs.'],
        ['Training in a practical skill can help people start a business.', true, 'The sewing cooperative illustrates how skills can lead to making and selling goods.'],
        ['The PDF describes rural producers as always having easy access to markets.', false, 'Distance from markets is one of the barriers mentioned.'],
        ['Higher income can help households improve their living standards.', true, 'The lesson connects income with better living conditions and education.'],
        ['Sustainable development focuses exclusively on meeting the needs of people alive today.', false, 'It also considers the ability of future generations to meet their needs.'],
        ['Borrowing may support growth in the short term.', true, 'Borrowing can help at first, although high debt may cause problems later.'],
        ['Economic sustainability can be judged from first-day sales alone.', false, 'It depends on whether the project stays financially viable over time.'],
        ['The lesson includes the risk of crime in its discussion of rapid social change.', true, 'Crime is given as a possible social problem.'],
        ['Protecting a community’s culture belongs only to environmental sustainability.', false, 'Culture is part of the social dimension.'],
        ['Running down natural resources can eventually cause development to decline.', true, 'Protecting resources helps development continue.'],
        ['A financially successful project automatically meets all three sustainability goals.', false, 'Social well-being and environmental protection must also be considered.']
    ];

    const sections = [
        {
            title: 'South Africa and Trade',
            memory: [
                ['Gold and coal', 'Two minerals South Africa sells abroad'],
                ['Fruit and wine', 'Two agricultural products sold to other countries'],
                ['Cars and canned food', 'The two examples of manufactured products sold abroad'],
                ['Oil and chemicals', 'Two of the items South Africa buys from abroad'],
                ['Sales abroad', 'Money earned when goods go to buyers in another country'],
                ['Purchases from abroad', 'Money spent bringing goods in from another country'],
                ['Rising export price', 'An opportunity to earn more on each unit sold abroad'],
                ['Higher import value', 'A deficit if it exceeds what exports are worth']
            ],
            drag: [
                ['Growing fruit for sale abroad', 'Income from an agricultural export'],
                ['Producing cars for overseas buyers', 'Income from a manufactured export'],
                ['Buying foreign machinery', 'Spending on imported equipment'],
                ['Selling platinum to another country', 'Income from a mineral export']
            ],
            snake: [
                ['A South African company sells iron abroad and buys machinery overseas. Which of its transactions adds to national export value?', 'Selling the iron', 'Buying the machinery', 'Paying to import the machinery', 'Both transactions count as exports'],
                ['Which group of exports has both a food crop and a product from sheep?', 'Agricultural products', 'Minerals', 'Machinery', 'Chemicals'],
                ['Import value is R12 million and export value is R9 million. Which statement describes the difference?', 'The trade deficit is R3 million', 'The trade surplus is R3 million', 'The trade deficit is R21 million', 'Export value matches import value'],
                ['A country had a trade deficit. Its import value stays the same and its exports improve until the two values match. What has happened?', 'The deficit has been eliminated', 'The deficit has widened', 'A trade surplus equal to all exports has appeared', 'Its import value has risen by the amount of the deficit'],
                ['Oil still costs R100 per unit while an exported unit of gold rises from R200 to R300. What is the new number of oil units that one gold unit’s earnings could pay for?', 'Three units of oil', 'Two units of oil', 'One unit of oil', 'Four units of oil'],
                ['Gold and oil prices rise by the same percentage. What can you infer about their relative prices?', 'Gold’s price relative to oil is unchanged', 'Gold’s price has risen faster than oil’s', 'Oil’s price has risen faster than gold’s', 'The two prices must now have the same value'],
                ['A country wants to use trade to support development. Which target is consistent with the PDF’s discussion of the balance of trade?', 'Keep export earnings at least as high as spending on imports', 'Make the number of import categories greater than export categories', 'Raise spending on imports faster than export earnings', 'Compare export prices only and ignore how much is bought from abroad']
            ]
        },
        {
            title: 'Fair Trade, Agreements and Quotas',
            memory: [
                ['Mutual benefit', 'A trade outcome that helps both countries'],
                ['Unfair trading conditions', 'Can slow a country’s development'],
                ['Free trade agreement', 'A deal intended to lower trade barriers among its members'],
                ['Import tax', 'A charge that raises the cost of bringing foreign goods into a country'],
                ['Clothing import cap', 'A limit on the number of clothes that can come from abroad'],
                ['Reducing trade barriers', 'Making it easier for trading partners to sell to one another'],
                ['Competition from cheap imports', 'The pressure on local clothing producers in the quota example'],
                ['Protecting jobs', 'A reason to shield a local industry from an influx of cheaper goods']
            ],
            drag: [
                ['Charge R5 for each imported hat', 'Tariff'],
                ['Allow a maximum of 2,000 imported hats', 'Import quota'],
                ['Agree to remove taxes between partner countries', 'Free trade agreement'],
                ['Ensure both trading partners share the gains', 'Equitable trading relations']
            ],
            snake: [
                ['Which question goes to the heart of whether a trade relationship is equitable?', 'How does each partner benefit from the arrangement?', 'Do both partners sell exactly the same products?', 'Did both partners sign their first agreement in 1994?', 'Does one partner have a larger local clothing industry?'],
                ['A product can still be imported in any amount, but the importer must now pay a border tax. What changed?', 'The cost per unit of bringing it in', 'The maximum number of units allowed', 'The number of units counted as local production', 'The export price set by the foreign seller'],
                ['A country has used up its quota for the year. What follows for traders who want to bring in more of the same good during that period?', 'They have reached the allowed import limit', 'They can import without recording the extra units', 'The extra units are necessarily taxed at a higher rate', 'They can bring the goods in if enough units were made locally'],
                ['If two countries remove a tariff in a free trade agreement, which item could disappear from a trader’s costs?', 'The tax charged for bringing in an eligible product', 'The price the trader pays the supplier', 'The cost of transporting the goods', 'The wages paid for making the goods'],
                ['Cheap foreign clothing is affecting local production. Which result would suggest that the quota is meeting its employment goal?', 'Fewer local jobs are lost', 'More foreign clothing comes in above the cap', 'Oil imports cost less', 'Exports of minerals grow faster than exports of fruit'],
                ['Two countries can now trade more easily. What further outcome would support calling the relationship fair?', 'The opportunities created help both countries', 'One country now captures all the gains', 'A tariff is replaced by an equally difficult barrier', 'The agreement makes buying or selling harder for one side'],
                ['Why is the number of signed trade agreements alone a poor measure of fair trade?', 'It gives no evidence about how the benefits are shared', 'It tells you exactly what each country earned from exports', 'It proves an equal value of imports and exports', 'It shows how many local manufacturing jobs were protected']
            ]
        },
        {
            title: 'Community and Rural Development',
            memory: [
                ['Alternative to industrialisation', 'A smaller, sustainable approach to local development'],
                ['Participatory planning', 'Residents help decide what their area needs'],
                ['Empowerment', 'Greater local control of development decisions'],
                ['Sewing cooperative', 'Women working together to make and sell goods'],
                ['High rural unemployment', 'One reason an area may especially need projects that create opportunities'],
                ['Distance from markets', 'A barrier to reaching buyers'],
                ['Individual benefit', 'New skills or income for someone who takes part'],
                ['Community benefit', 'An enterprise creates opportunities beyond its owner']
            ],
            drag: [
                ['Decide what the settlement needs with residents', 'Local participation'],
                ['Practise making goods before setting up a business', 'Skills development'],
                ['Link village producers with customers', 'Better access to markets'],
                ['Use part of rising income to support schooling', 'Improved education']
            ],
            snake: [
                ['A new market link attracts plenty of buyers, but few villagers take part in producing the goods. What is the programme still struggling to do?', 'Spread work opportunities to more residents', 'Connect the village to potential customers', 'Enable at least some goods to be made locally', 'Show that there is demand for the goods'],
                ['Which step is most likely to make a community project meet locally identified needs?', 'Ask residents to identify the problem before selecting an activity', 'Choose the activity first and ask residents what they might buy', 'Start spending and invite residents to the launch', 'Use the same plan for every settlement without local input'],
                ['What should the sewing cooperative track to see whether completed products are actually generating income?', 'Money received from sales', 'How many machines are switched on', 'How many goods remain unsold', 'The distance to the nearest buyer'],
                ['Which result shows empowerment even before a project starts earning money?', 'Residents have greater control over how it will be run', 'Residents have been told how much money an outside partner hopes to earn', 'The project is described as large enough to export', 'The village reports that travel to a market still takes the same time'],
                ['A scheme opens access to buyers, but residents still need to learn how to make saleable products. What should accompany the market link?', 'Training in a useful production skill', 'A higher duty on imported oil', 'A restriction on how many customers can visit', 'A report that lists export prices but says nothing about the goods'],
                ['Why does the PDF suggest looking beyond expensive industrial projects?', 'Development opportunities can also come from smaller projects with less environmental harm', 'Financial cost and pollution increase whenever a project gets smaller', 'Only national trade agreements can raise household incomes', 'Smaller projects can improve production only if local people have no say'],
                ['A survey records higher earnings but says nothing about changes at home. Which follow-up would connect the earnings to an improvement in living standards?', 'Ask whether households can meet needs they could not afford before', 'Ask how many trade agreements were signed in the same year', 'Count finished goods that are still in storage', 'Find the price of the sewing equipment when it was first bought']
            ]
        },
        {
            title: 'Sustainability and the Future',
            memory: [
                ['Present needs', 'What development helps people meet today'],
                ['Future needs', 'What those who come after us must still be able to meet'],
                ['Long-term profitability', 'A project can continue to generate financial returns over time'],
                ['Excessive borrowing', 'A short-term boost that can leave a damaging burden later'],
                ['Social well-being', 'A goal of taking care of people as development happens'],
                ['Cultural continuity', 'Keeping valued traditions alive as circumstances change'],
                ['Careful use of resources', 'Keeping natural supplies available for future use'],
                ['Environmental decline', 'A possible outcome when resources are used up']
            ],
            drag: [
                ['Keep long-term income above ongoing costs', 'Economic sustainability'],
                ['Safeguard community well-being and culture', 'Social sustainability'],
                ['Protect the natural resources a project uses', 'Environmental sustainability'],
                ['Meet needs now and keep that possible in the future', 'Sustainable development']
            ],
            snake: [
                ['Two projects bring in the same income this month. What extra information helps distinguish their long-term financial prospects?', 'Whether each can cover its costs and debt over time', 'Whether both began in the same month', 'Whether their current income is written in the same units', 'Whether either is located near a trading partner'],
                ['A project can cover its costs, but community members say rapid change is eroding important traditions. Which evidence shows the weakness?', 'Residents’ concern about their culture', 'The ability to cover project costs', 'The number of agreements the country has signed', 'The current price of an imported resource'],
                ['What makes resource conservation an opportunity for development beyond the current year?', 'The resources remain available to support later activity', 'All project benefits can be taken out immediately', 'The need to manage costs disappears', 'Buyers no longer need to pay for goods'],
                ['A loan helps a project open early. Which outcome would turn that advantage into a financial problem?', 'The debt eventually becomes too large to manage', 'Income is enough to cover costs as well as repayments', 'The project becomes profitable over time', 'The loan is repaid without jeopardising the project'],
                ['Which plan covers all three sustainability dimensions?', 'Fund ongoing costs, support community well-being and conserve resources', 'Support community well-being and conserve resources without planning for costs', 'Cover costs and conserve resources while ignoring local culture', 'Cover costs and support local culture by using up essential resources'],
                ['Which result challenges the idea that the fastest development is always the best?', 'An early gain is followed by the loss of resources needed to continue', 'A project grows steadily and still covers its costs', 'Community traditions remain part of a project’s plans', 'The project creates income and helps households meet present needs'],
                ['In the PDF’s three-circle diagram, what does the central overlap represent?', 'The economic, social and environmental aims being met together', 'The economic and social aims being met with no environmental protection', 'The social and environmental aims being met with no economic viability', 'Environmental action by itself']
            ]
        }
    ];
    const millionaire = [
        ['A business overseas orders cases of South African wine. Which business is the exporter?', 'The South African seller', 'The overseas buyer', 'The overseas business that imports oil', 'The South African business that buys overseas machinery', 'Follow the goods from the country that sells them.'],
        ['Which of these comes into South Africa in the PDF’s example of changing prices?', 'Oil', 'Gold', 'Platinum', 'Coal', 'The example compares an imported fuel with an exported metal.'],
        ['Imagine a set of scales showing the value of exports on one side and imports on the other. Why would the export side tip down?', 'The goods sold abroad are worth more than the goods bought from abroad', 'The goods bought abroad are worth more than the goods sold abroad', 'The values of the imports and exports are equal', 'The country buys and sells the same number of goods', 'The scales compare values. Think about what makes one side heavier.'],
        ['Three lists are labelled Exports, Imports and Domestic sales. Where would machinery bought from a foreign supplier go on South Africa’s list?', 'Imports', 'Exports', 'Domestic sales', 'In both Exports and Domestic sales', 'Decide which way the machinery moves across the border.'],
        ['People work side by side preparing soil and growing vegetables. Which activity from the lesson does this illustrate?', 'Community gardening', 'Managing imports at a port', 'Processing machinery exports', 'Sewing products for sale', 'Focus on what they are doing together in the soil.'],
        ['Some areas most in need of development are remote. Which situation matches the two difficulties highlighted in the PDF?', 'Many residents lack jobs and live far from markets', 'Markets are close but a new tariff is due to take effect', 'Many residents have jobs and can easily reach customers', 'Shopkeepers sell local goods and the area has no need for work opportunities', 'Think about access to work and access to customers.'],
        ['Which two things does the sewing example show happening in the same enterprise?', 'Making products and selling the products', 'Importing oil and exporting fruit', 'Levying tariffs and setting quotas', 'Taking out loans and taxing overseas goods', 'Think about what turns women’s skills into income.'],
        ['Which pair of risks explains why a community might consider options beyond industrialisation?', 'Expense and pollution', 'Market access and earnings', 'Local participation and training', 'Profitability and cultural continuity', 'The lesson points to both money and environmental costs.'],
        ['Which side of the sustainability diagram would a discussion of fairness and well-being among people fit best?', 'Social equity', 'Economic viability', 'Environmental protection', 'Balance of trade', 'Focus on what happens to people as development takes place.'],
        ['The import–export diagram pairs a delivery truck with a trade task. Which task does the truck represent?', 'Arranging the transport of goods', 'Choosing what customers need', 'Competing on the price of goods', 'Agreeing to lower an import tariff', 'Think about the role a delivery truck plays once goods are ready to be moved.'],
        ['A country cuts its import bill by R4 million while export earnings stay the same. What happens to its trade balance?', 'It improves by R4 million', 'It worsens by R4 million', 'It moves to a deficit of exactly R4 million', 'It stays the same because exports are unchanged', 'Spending less improves the difference between export earnings and import spending.'],
        ['A trading partner says the number of goods it bought is larger than the number it sold. Why is this insufficient to identify a trade deficit?', 'You need the amount paid for imports and the amount earned from exports', 'You need to know which goods were subject to a quota', 'You need to know how many people got jobs', 'You need to know when the country signed its first agreement', 'A trade balance compares money values.'],
        ['Which observation would help explain an improved price relationship but would leave total export earnings uncertain?', 'The price received for a unit of exports rose relative to the price of imports', 'The total export earnings kept increasing every quarter', 'The number of jobs in the largest export industry rose', 'The country reduced the quantity of imports allowed under a quota', 'A price per unit and total earnings measure different things.'],
        ['Export prices rise, yet total export earnings fall. Which change could explain how both happened?', 'The quantity of exports sold fell enough to reduce total earnings', 'The same volume of exports sold at higher prices', 'The quantity of exports sold grew as the price rose', 'The amount sold and the price both remained unchanged', 'Total earnings depend on how much is sold as well as the price per unit.'],
        ['If the price of imported oil rises faster than that of exported gold, how does this compare with the favourable example in the lesson?', 'The price relationship moves in the opposite direction', 'Gold gains even more in relation to oil', 'The difference in how fast the two prices rise disappears', 'It proves that South Africa’s total export earnings are greater than imports', 'Compare which of the two prices rises faster.'],
        ['A government lowers the tariff on a product but keeps its existing quota. Which restriction can still prevent more goods from entering?', 'The maximum quantity allowed under the quota', 'The previous tax rate on each imported unit', 'The total amount earned from exports', 'The lower price of each imported item', 'A change to a tax can leave a quantity limit in place.'],
        ['Which observation describes a result an import quota could achieve even if it does not change the local retail price?', 'The number of imported items entering is held below a cap', 'The market price of oil automatically falls', 'Every household buys additional local goods', 'The value of exports matches the value of imports', 'The rule applies to a quantity.'],
        ['How can the same agreement make border trade easier while leaving questions about development unanswered?', 'It can reduce barriers before its benefits to both economies have been measured', 'It can make trade easier simply by raising all its barriers', 'It requires both economies to record equal levels of development', 'It automatically increases income in every rural community', 'An agreement’s rules come first. Evidence about its effects comes later.'],
        ['A village needs incomes to improve. Which set of steps is most consistent with the project approach in the lesson?', 'Consult residents, build skills and link the goods they make to buyers', 'Open a workshop, store all output and leave planning to outsiders', 'Open a workshop to sell overseas before deciding what to make or whom to train', 'Compare trade figures nationally before handing residents an unrelated project', 'Look for local input, a way to make goods and a way to sell them.'],
        ['Two projects both offer jobs. Which added feature makes one clearly community-based?', 'Local residents help decide which needs it will address', 'The project buys new machinery from abroad', 'The project earns the same amount from every sale', 'The project is located far from customers', 'Employment by itself tells you little about who makes decisions.'],
        ['A cooperative’s sales support its members. Which additional outcome would fit a report about the whole settlement’s development?', 'Other residents gain new ways to earn income because of the enterprise', 'Only the original members are counted in the report', 'The members learn how much each sewing machine cost', 'A buyer overseas receives a shipment of local goods', 'Look for an effect on people beyond the group that made the sales.'],
        ['Rural training increases production, but incomes still lag. Which piece of evidence would point to the problem raised by the lesson’s discussion of distance?', 'There are few buyers accessible to the producers', 'A larger number of residents took part in training', 'Participants can now use sewing machines', 'The programme produced the number of goods it planned', 'The ability to produce goods differs from the ability to reach customers.'],
        ['A proposal predicts strong first-year sales and steadily rising debt thereafter. What is the main uncertainty?', 'Whether the project can remain financially viable', 'Whether residents can maintain their traditions', 'Whether the project uses any natural resources', 'Whether the area has signed a trade agreement', 'Look at what the debt could do after the first year.'],
        ['Which kind of evidence would test whether an immediate need was met by using up resources needed later?', 'Compare what people gained with how much of the resource remains over time', 'Count only how many people took part on opening day', 'Record the names of the countries in the last trade agreement', 'Compare the cost of two loans without recording resource use', 'You need evidence from today and evidence about what will still be available.'],
        ['A growing project remains profitable and uses resources carefully, but disputes arise over changes to traditions. What deserves more attention?', 'The project’s social effects', 'The balance of trade in the country', 'The project’s profit margin', 'The quantity of imports permitted', 'The shortfall involves how people experience change.'],
        ['A project takes longer to use up a natural supply after changing how it works. Which additional finding would support keeping the change on financial grounds?', 'Income still covers the operating costs under the new approach', 'Participants have fewer chances to practise local traditions', 'The project preserves more of the supply', 'Other countries have signed several trade agreements', 'The question asks about the money side of the change.'],
        ['Which comparison best illustrates why the PDF treats sustainability as long term?', 'An early increase in output gives way to a decline when resources run low', 'Two markets report different numbers of buyers on the same day', 'One imported item costs more than one exported item today', 'Two training groups finish their programmes in different villages', 'Look for a change over time caused by how resources are used.'],
        ['Why might retaining part of a natural resource be better for a project than maximising this year’s extraction?', 'The project can keep drawing on it to support development later', 'Keeping some of it makes all goods cheaper to import', 'The first year is the only time when a project needs resources', 'Preserving it makes the debt disappear automatically', 'Consider whether the activity can continue once the first year ends.'],
        ['Which recommendation uses trade to help a local venture without neglecting sustainability?', 'Find buyers and grow sales within the limits of what the venture can support', 'Accept orders that require the venture to exhaust its resources this year', 'Focus on first-year sales and leave future operating costs undecided', 'Agree to drop all protections for local well-being to increase sales', 'A new market should support benefits the venture can sustain.'],
        ['A profitable project helps households but is exhausting its resources. What single change targets the problem while keeping the other goals in view?', 'Reduce the rate of resource use and check that household benefits and finances can continue', 'Increase borrowing to speed up the use of the remaining resources', 'Record only the project’s earnings to show it is sustainable', 'Use up the resources first and consider the next generation afterward', 'Work on keeping the resources available and consider the effects on the other two goals.']
    ];

    const jeopardy = [
        ['Sort a South African sale of coal, a purchase of oil and a sale of canned food into three trade categories.', 'Coal is a mineral export, oil is an import, and canned food is a manufactured export.'],
        ['What pair of activities could a South African port handle for the agricultural and machinery trades described in the lesson?', 'For example, loading fruit, wine or wool for export and unloading imported machinery.'],
        ['What separates fruit shipped as fruit from fruit processed and sold as canned food in the lesson’s export lists?', 'Fruit is an agricultural export. The finished canned product is classified as a manufactured export.'],
        ['Explain why the year given for South Africa’s trade agreements cannot tell you how evenly trade gains were shared.', 'The date tells you when the period in the lesson begins. You need evidence of what each partner gained to judge fairness.'],
        ['Exports increase from R40 million to R50 million, while imports rise from R45 million to R50 million. How does the trade position change?', 'A R5 million deficit becomes a balanced position.'],
        ['Exports and imports each increase by R8 million. What effect does this have on the balance of trade?', 'It stays the same because both sides of the comparison rise by the same amount.'],
        ['Why could a country have a trade deficit even if it sells several types of products abroad?', 'The variety of goods does not determine their total value. Imports could still cost more than all those exports bring in.'],
        ['If relative export prices improve, what separate piece of evidence would show that the country also moved out of deficit?', 'Its total export earnings would need to match or exceed its total spending on imports.'],
        ['What price change for imported oil could improve the gold-to-oil price relationship even if the gold price stays steady?', 'A fall in the price of imported oil.'],
        ['In the gold and oil example, why do both price movements need to be considered when both goods become more expensive?', 'The price relationship improves if gold rises faster. It moves the other way if oil rises faster.'],
        ['The PDF places “Free Trade” and “Fair Trade” on a set of scales. What does each idea ask you to consider about the same relationship?', 'Free trade concerns how easily goods can cross borders. Fair trade concerns how the partners benefit from the relationship.'],
        ['The import–export diagram includes a handshake labelled “Relations”. What outcome for the countries would make that symbol especially fitting?', 'A fair relationship in which the countries cooperate and both benefit.'],
        ['After reducing trade barriers, what information from each of two partner countries would help test whether the agreement supports equitable development?', 'Evidence of development gains attributable to the agreement in each country, such as better trading opportunities or stronger economic activity.'],
        ['A duty of R5 applies per item. A separate quota allows 200 items in. On a shipment of 100 items, what changes if the duty is removed and the quota stays?', 'The importer saves R500 in duty. The maximum stays at 200 items.'],
        ['Why is a cap aimed at imported clothing a more direct response to pressure on local clothing factories than a cap on imported oil?', 'Imported clothing competes with what local clothing factories sell. Oil is a different product.'],
        ['A clothing quota has been in effect for a year. What two records would you compare to see whether it restricted imports and helped protect local jobs?', 'Imported clothing quantities against the quota and employment or job losses at local clothing producers.'],
        ['What does a quota set a limit on, and which outcome still needs to be measured to see if local industry benefits?', 'It limits how much of the good may be imported. Local production or jobs must still be measured to see whether protection helped.'],
        ['Why can a settlement consider a small project even if it has no budget for industrial development?', 'The lesson describes smaller-scale projects as another way to create development opportunities, including through local skills and businesses.'],
        ['What two kinds of evidence would show that a smaller project is avoiding the drawbacks the PDF associates with industrialisation?', 'Evidence that its costs can be kept manageable and that it causes less pollution.'],
        ['How could residents show their influence in a project after the initial meeting is over?', 'They could take part in ongoing decisions and adjust the project to meet community needs.'],
        ['The PDF shows people working together in a garden. How could a project like that illustrate both local participation and community benefit?', 'Residents could help plan and run it together, and the produce or income could benefit people in their community.'],
        ['How could the sewing project help someone who previously lacked both a practical skill and a source of income?', 'Training would teach sewing. Making and selling the goods could provide income.'],
        ['What is the difference between counting the people trained in the cooperative and counting the people selling products after training?', 'The first measures participation in training. The second gives evidence that participants can use the skill to earn income.'],
        ['A village project can fund either more training or help finding buyers. What evidence would favour spending the money on training first?', 'Residents can reach buyers, but lack the skills needed to make the products buyers will pay for.'],
        ['A programme in a rural area reaches a new market. Why should its organisers also look at whether more local residents found work?', 'Reaching buyers solves one barrier. Employment evidence helps show whether the programme also addresses unemployment.'],
        ['A local business helps pay for a learner’s education. How does that show an effect outside the business itself?', 'Income earned from the business can support schooling, so the benefit extends beyond making and selling goods.'],
        ['Give one sign of a gain for an individual and a different sign that a community project has had a wider impact.', 'A participant gains sewing skills or income. Other households may find work or see better living standards.'],
        ['A project promises benefits for several years. What would you ask about the resources its successors will inherit?', 'Will enough of the resources still be available for future generations to meet their own needs?'],
        ['What would a long-term project have to plan before treating borrowing as a development opportunity?', 'How it will stay profitable and manage repayments over time without accumulating excessive debt.'],
        ['A loan pays for equipment now. What would show the loan made the business more resilient instead of leaving later finances weaker?', 'Ongoing income covers the operating costs and repayments while the business remains viable.'],
        ['Why might selling more goods be an unreliable measure of economic sustainability after a project has expanded?', 'Sales alone do not show if earnings cover the costs and debt associated with the expansion.'],
        ['What would you investigate if a project reported higher incomes but residents said their daily lives were getting worse?', 'The effects on social well-being, including whether rapid change has disrupted community life or cultural practices.'],
        ['Besides income figures, what local information could show whether development is supporting the culture of a settlement?', 'Ask whether residents can keep practising traditions or maintain aspects of community life that matter to them.'],
        ['How do community involvement and social sustainability contribute at different points in a development project?', 'Participation gives people a role in shaping the plans. Social sustainability asks how the project protects their well-being and culture over time.'],
        ['What could happen to a project’s income if its resource supply shrinks and the project keeps depending on that supply?', 'The project may produce and sell less, so depletion can cause both environmental and economic decline.'],
        ['In the three-circle model, what would be missing from a project that protects resources and is profitable but gives little attention to people’s welfare?', 'The social dimension, labelled social equity in the diagram.'],
        ['A project has strong community support, conserves resources and repeatedly runs out of money. What change would help it reach the centre of the sustainability diagram?', 'It needs a way to cover long-term costs while preserving the community and environmental gains.'],
        ['How could extra trade income help a local project make progress under each of the three sustainability dimensions?', 'It could cover long-term costs, benefit the people who take part or live nearby, and support careful use or protection of resources.'],
        ['What does the lesson say can go wrong if a country pursues growth through unfair trade or through using resources unsustainably?', 'Unfair trade can slow development, and unsustainable use can make development decline or break down later.'],
        ['Before calling a new development programme successful, what would you ask about who decides, who benefits and how long the benefits can last?', 'Ask whether local people have a say, whether gains reach people beyond the project itself, and whether its finances, community and resources can support it over time.']
    ];

    const toChoice = ([q, correct, first, second, third, hint], index) => {
        const options = [first, second, third];
        const a = index % 4;
        options.splice(a, 0, correct);
        return { q, options, a, ...(hint ? { hint } : {}) };
    };

    const content = {
        spin: {
            definitions: definitions.map(([q, a]) => ({ q, a })),
            terms: terms.map(([a, q]) => ({ q, a })),
            multipleChoice: spinChoice.map(toChoice).map(({ q, options, a }) => ({ q, options, a: options[a] })),
            trueFalse: trueFalse.map(([q, isTrue, exp]) => ({ q, options: ['True', 'False'], a: isTrue ? 'True' : 'False', exp }))
        },
        memory: {},
        memoryTitles: {},
        drag: {},
        dragTitles: {},
        snake: {},
        snakeTitles: {},
        millionaire: millionaire.map(toChoice),
        jeopardy: jeopardy.map(([q, a]) => ({ q, a }))
    };

    sections.forEach(({ title, memory, drag, snake }, index) => {
        const number = index + 1;
        content.memoryTitles['topic' + number] = title;
        content.memory['topic' + number] = memory.flatMap(([term, meaning], pair) => [
            { id: pair + 1, text: term }, { id: pair + 1, text: meaning }
        ]);
        content.dragTitles['unit' + number] = title;
        content.drag['unit' + number] = drag.map(([item, match]) => ({ item, match }));
        content.snakeTitles['game' + number] = title;
        content.snake['game' + number] = snake.map(toChoice);
    });

    return content;
})();
