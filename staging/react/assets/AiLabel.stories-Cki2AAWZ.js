var E=Object.defineProperty;var i=(o,r)=>E(o,"name",{value:r,configurable:!0});import{R as p,aj as H,r as T,a as D}from"./iframe-nQ7LIX8-.js";import{s as z,m as I,E as b}from"./_storybook-styles-B8o0FymU.js";import{D as y}from"./DatagridActions-Bxnx-zzm.js";import{A as e}from"./getArgTypes-Ci8wh0IQ.js";import{D as h,u as f,a as R}from"./useDatagrid-mabFO0AZ.js";import{u as N}from"./useExpandedRow-C4qketDf.js";import{u as G}from"./useSelectRows-BJH_E5ch.js";import{c as P}from"./bucket-7-Br6s9aIP.js";import{T as _}from"./bucket-20-DqnJazTN.js";import"./preload-helper-Cc2_yIPf.js";import"./bucket-2-VTXxkGsL.js";import"./index-C0qaiPE7.js";import"./index-DCGnwdpv.js";import"./bucket-8-C5vWEa3m.js";import"./bucket-21-C6QKV_5e.js";import"./MenuItem-4TlDY1Kz.js";import"./Text-BkUtfQvA.js";import"./defaultItemToString-DDHghiWu.js";import"./useAttachedMenu-CaZB8pPl.js";import"./environment-DRRHKtsv.js";import"./useControllableState-V9mbUyAP.js";import"./ComposedModal-BbkndDcL.js";import"./mergeRefs-BH0-8uDG.js";import"./index-DQkbsfso.js";import"./LayerContext-GcSHHzWD.js";import"./clamp-ekNJC_Xv.js";import"./isTopmostVisibleModal-DhTukNKH.js";import"./InlineLoading-CCvbtFcx.js";import"./ButtonSet-DrG0pm-d.js";import"./wrapFocus-Db92jthA.js";import"./OverflowMenuItem-DEznlWNO.js";import"./TableToolbarSearch-Cj-OQQmz.js";import"./wrapComponent-DeT87tZT.js";import"./Search-CWKAzAm9.js";import"./useNoInteractiveChildrenForLabel-BPZ8RlAN.js";import"./FormContext-DSzmPTx3.js";import"./bucket-17-BllJ5u8B.js";import"./TableToolbar-DhSFTSSv.js";import"./bucket-0-C6iOPY0a.js";import"./TableRow-DyHLVxTU.js";import"./bucket-1-Buat3XY0.js";import"./index-CBRRrD0E.js";import"./index-Cuy5JzYF.js";import"./bucket-14-DZT2zw3R.js";import"./useOutsideClick-Do6Vw_Cj.js";import"./Dropdown-_x0F562F.js";import"./downshift.esm-ZEVy7PK5.js";import"./inheritsLoose-CdLKJotq.js";import"./useNormalizedInputProps-BZANx6sx.js";import"./index-DhDO8wix.js";import"./useFilterContext-CM4oGJMM.js";import"./useIsomorphicEffect-DVIFedV_.js";import"./bucket-6-Cf3403mM.js";import"./bucket-16-YBdXo9yx.js";import"./devtools-COVmGkTg.js";import"./ErrorEmptyState-Dqm7dsmG.js";import"./EmptyState-BmkRO0pj.js";import"./EmptyStateV2.deprecated-r9rH8PLz.js";import"./Link-BZ61Cmzt.js";import"./ErrorIllustration-CZAQTVWW.js";import"./useId-scag_-XL.js";import"./uuidv4-Fbcg8Vng.js";import"./NoDataEmptyState-EIDt9qNC.js";import"./NoDataIllustration-BqQd401H.js";import"./NotFoundEmptyState-COCLCrT4.js";import"./NotFoundIllustration-jzMPlHji.js";import"./index.esm-DADzbtN6.js";import"./usePreviousValue-Bcagg_wM.js";import"./useResizeObserver-BCyETzCH.js";import"./getFocusableElements-D5asDxIQ.js";import"./index-DlON_jEx.js";import"./index-MGKnbw3A.js";import"./props-helper-yNeXm3v_.js";import"./useClickOutside-DWypRX3L.js";import"./AccordionItem-eq1ALSH6.js";import"./Checkbox-CzpdjPlk.js";import"./hasHelperText-CcJ_VphT.js";import"./RadioButton-fczH4mn3.js";import"./DatePicker-nt285UoO.js";import"./FormGroup-BIeIpe-P.js";import"./MultiSelect-CtWimIAt.js";import"./NumberInput-CfIwAqJt.js";import"./bucket-18-aAg1LvNk.js";import"./RadioButtonGroup-DV7r74q1.js";import"./index-BSGBYedF.js";import"./usePrefersReducedMotion-CZZuvD3e.js";import"./usePresence-CXdSuTbY.js";import"./ActionSet-CmcHOFJX.js";import"./useWindowResize-C93uwJvh.js";import"./TagSet-BFYOnrl6.js";import"./Tag-B-aCUTpK.js";import"./DefinitionTooltip-_EjgHrSa.js";import"./DismissibleTag-C0WTodud.js";import"./usePortalTarget-BFC_5oFv.js";import"./OperationalTag-BG5ZRFSH.js";import"./SkeletonText-DcnODhYb.js";import"./getNodeTextContent-CjFansOq.js";import"./useFocusRowExpander-tMBiLbeJ.js";import"./TableSelectRow-qtlHhJ0i.js";const{action:A}=__STORYBOOK_MODULE_ACTIONS__,vo={title:"Deprecated/Datagrid/AILabel",component:h,tags:["autodocs"],parameters:{chromatic:{disableSnapshot:!0},styles:z,docs:{page:i(()=>p.createElement(H,{omitCodedExample:!0,blocks:[{description:"A Carbon AI Label can be used within the Datagrid for both column headers and rows. To include a column header AI Label, include a `aiLabel` property within your column definition and include the AILabel component as it's own custom component. <br/> The `slug` property has been deprecated. It will only be supported for a limited time in future. Please use `aiLabel` property instead.",source:{code:`
{
  Header: 'Visits',
  accessor: 'visits',
  aiLabel: <ExampleAILabel />,
}
`}},{description:"or used directly from the AILabel component itself",source:{code:`
{
  Header: 'Visits',
  accessor: 'visits',
  aiLabel: (
    <AILabel className="ai-label-container" autoAlign={false} align="bottom-right">
      <AILabelContent>
        ...
        ...
      </AILabelContent>
    </AILabel>
  ),
}
`}},{description:"To include a AILabel on the row level, include a `aiLabel` property in your row data with the same structure as outlined above."}]}),"page")},layout:"fullscreen"},argTypes:{featureFlags:{table:{disable:!0}}},excludeStories:["ExampleAILabel"]},B=i((o,r)=>[{Header:"Row Index",accessor:i((u,m)=>m,"accessor"),sticky:"left",id:"rowIndex"},{Header:"First Name",accessor:"firstName"},{Header:"Last Name",accessor:"lastName"},{Header:"Age",accessor:"age",width:60},{Header:"Visits",accessor:"visits",width:120,aiLabel:!o&&p.createElement(b,{align:r})},{Header:"Someone 1",accessor:"someone1",aiLabel:!o&&p.createElement(b,{align:r}),width:200},{Header:"Someone 2",accessor:"someone2"},{Header:"Someone 3",accessor:"someone3"},{Header:"Someone 4",accessor:"someone4"},{Header:"Someone 5",accessor:"someone5"},{Header:"Someone 6",accessor:"someone6"},{Header:"Someone 7",accessor:"someone7"},{Header:"Someone 8",accessor:"someone8"},{Header:"Someone 9",accessor:"someone9"},{Header:"Someone 10",accessor:"someone10"}],"getDefaultHeader"),d={gridTitle:"Data table title",gridDescription:"Additional information if needed",useDenseHeader:!1,rowSize:"lg",rowSizes:[{value:"xl",labelText:"Extra large"},{value:"lg",labelText:"Large"},{value:"md",labelText:"Medium"},{value:"xs",labelText:"Small"}],onRowSizeChange:i(o=>{console.log("row size changed to: ",o)},"onRowSizeChange"),rowActions:[{id:"edit",itemText:"Edit",icon:P,onClick:A("Clicked row action: edit")},{id:"delete",itemText:"Delete",icon:_,isDelete:!0,onClick:A("Clicked row action: delete")}]},c={gridTitle:d.gridTitle,gridDescription:d.gridDescription,useDenseHeader:d.useDenseHeader,rowSize:d.rowSize,rowSizes:d.rowSizes,onRowSizeChange:d.onRowSizeChange},v=i(({row:o})=>{const r=D();return p.createElement("div",{className:`${r}__test-class-with-prefix-hook`},"Content for row index: ",o.id)},"ExpansionRenderer"),k=i(({rowAiLabel:o,rowAiLabelAlign:r,withSorting:u,withSelect:m,withExpansion:g,...S})=>{const L=p.useMemo(()=>B(o,r),[]),[x]=T.useState(I(10,2,{enableAIRow:o,aiLabelAlign:r})),C=f({columns:L,data:x,DatagridActions:y,ExpandedRowContentComponent:v,...S.defaultGridProps},u?R:"",m?G:"",g?N:"");return p.createElement(h,{datagridState:C})},"GridWithAILabelColumnHeader"),w=i(({rowAiLabel:o,rowAiLabelAlign:r,withSorting:u,withSelect:m,withExpansion:g,...S})=>p.createElement(k,{defaultGridProps:{...S},withSorting:u,rowAiLabel:o,rowAiLabelAlign:r,withSelect:m,withExpansion:g}),"GridWithAILabelColumnHeaderWrapper"),W="Column AILabel",t=w.bind({});t.storyName=W;t.argTypes={gridTitle:e.gridTitle,gridDescription:e.gridDescription,useDenseHeader:e.useDenseHeader,rowSize:e.rowSize,rowSizes:e.rowSizes,onRowSizeChange:e.onRowSizeChange,expanderButtonTitleExpanded:"Collapse row",expanderButtonTitleCollapsed:"Expand row"};t.args={...c};const O="Column AILabel sort",a=w.bind({});a.storyName=O;a.argTypes={gridTitle:e.gridTitle,gridDescription:e.gridDescription,useDenseHeader:e.useDenseHeader,rowSize:e.rowSize,rowSizes:e.rowSizes,onRowSizeChange:e.onRowSizeChange,expanderButtonTitleExpanded:"Collapse row",expanderButtonTitleCollapsed:"Expand row"};a.args={...c,withSorting:!0};const M="Row AILabel",n=w.bind({});n.storyName=M;n.argTypes={gridTitle:e.gridTitle,gridDescription:e.gridDescription,useDenseHeader:e.useDenseHeader,rowSize:e.rowSize,rowSizes:e.rowSizes,onRowSizeChange:e.onRowSizeChange,expanderButtonTitleExpanded:"Collapse row",expanderButtonTitleCollapsed:"Expand row"};n.args={...c,rowAiLabel:!0,rowAiLabelAlign:"right"};const V="Row AILabel with selection",s=w.bind({});s.storyName=V;s.argTypes={gridTitle:e.gridTitle,gridDescription:e.gridDescription,useDenseHeader:e.useDenseHeader,rowSize:e.rowSize,rowSizes:e.rowSizes,onRowSizeChange:e.onRowSizeChange,expanderButtonTitleExpanded:"Collapse row",expanderButtonTitleCollapsed:"Expand row"};s.args={...c,rowAiLabel:!0,rowAiLabelAlign:"right",withSelect:!0};const F="Row AILabel with selection and expansion",l=w.bind({});l.storyName=F;l.argTypes={gridTitle:e.gridTitle,gridDescription:e.gridDescription,useDenseHeader:e.useDenseHeader,rowSize:e.rowSize,rowSizes:e.rowSizes,onRowSizeChange:e.onRowSizeChange,expanderButtonTitleExpanded:"Collapse row",expanderButtonTitleCollapsed:"Expand row"};l.args={...c,rowAiLabel:!0,rowAiLabelAlign:"right",withSelect:!0,withExpansion:!0};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  rowAiLabel,
  rowAiLabelAlign,
  withSorting,
  withSelect,
  withExpansion,
  ...args
}) => {
  return <GridWithAILabelColumnHeader defaultGridProps={{
    ...args
  }} withSorting={withSorting} rowAiLabel={rowAiLabel} rowAiLabelAlign={rowAiLabelAlign} withSelect={withSelect} withExpansion={withExpansion} />;
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  rowAiLabel,
  rowAiLabelAlign,
  withSorting,
  withSelect,
  withExpansion,
  ...args
}) => {
  return <GridWithAILabelColumnHeader defaultGridProps={{
    ...args
  }} withSorting={withSorting} rowAiLabel={rowAiLabel} rowAiLabelAlign={rowAiLabelAlign} withSelect={withSelect} withExpansion={withExpansion} />;
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`({
  rowAiLabel,
  rowAiLabelAlign,
  withSorting,
  withSelect,
  withExpansion,
  ...args
}) => {
  return <GridWithAILabelColumnHeader defaultGridProps={{
    ...args
  }} withSorting={withSorting} rowAiLabel={rowAiLabel} rowAiLabelAlign={rowAiLabelAlign} withSelect={withSelect} withExpansion={withExpansion} />;
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`({
  rowAiLabel,
  rowAiLabelAlign,
  withSorting,
  withSelect,
  withExpansion,
  ...args
}) => {
  return <GridWithAILabelColumnHeader defaultGridProps={{
    ...args
  }} withSorting={withSorting} rowAiLabel={rowAiLabel} rowAiLabelAlign={rowAiLabelAlign} withSelect={withSelect} withExpansion={withExpansion} />;
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
  rowAiLabel,
  rowAiLabelAlign,
  withSorting,
  withSelect,
  withExpansion,
  ...args
}) => {
  return <GridWithAILabelColumnHeader defaultGridProps={{
    ...args
  }} withSorting={withSorting} rowAiLabel={rowAiLabel} rowAiLabelAlign={rowAiLabelAlign} withSelect={withSelect} withExpansion={withExpansion} />;
}`,...l.parameters?.docs?.source}}};const ko=["AILabelColumnHeaderStory","AILabelSortableColumnHeaderStory","AILabelRowStory","AILabelRowSelectionStory","AILabelRowSelectionAndExpandStory"];export{t as AILabelColumnHeaderStory,l as AILabelRowSelectionAndExpandStory,s as AILabelRowSelectionStory,n as AILabelRowStory,a as AILabelSortableColumnHeaderStory,ko as __namedExportsOrder,vo as default};
//# sourceMappingURL=AiLabel.stories-Cki2AAWZ.js.map
