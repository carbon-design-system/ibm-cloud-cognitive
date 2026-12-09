var E=Object.defineProperty;var i=(o,r)=>E(o,"name",{value:r,configurable:!0});import{R as p,aj as H,r as T,a as D}from"./iframe-CCIKABRJ.js";import{s as z,m as I,E as b}from"./_storybook-styles-BhqIpGtk.js";import{D as y}from"./DatagridActions-CI4Lzqir.js";import{A as e}from"./getArgTypes-Ci8wh0IQ.js";import{D as h,u as f,a as R}from"./useDatagrid-DuOkgdqG.js";import{u as N}from"./useExpandedRow-CK_YF_-7.js";import{u as G}from"./useSelectRows-T3myZwpO.js";import{c as P}from"./bucket-7-DwjIZOuB.js";import{T as _}from"./bucket-20-peTwRkuV.js";import"./preload-helper-Cc2_yIPf.js";import"./bucket-2-DyhJ37j7.js";import"./index-vF5469ZV.js";import"./index-B_d1WBUC.js";import"./bucket-8-CoQscrFM.js";import"./bucket-21-XxcZvw2H.js";import"./MenuItem-BlD9xSGg.js";import"./Text-BGnpHef6.js";import"./defaultItemToString-DDHghiWu.js";import"./useAttachedMenu--xVexVyY.js";import"./environment-DRRHKtsv.js";import"./useControllableState-BVJ_04AK.js";import"./ComposedModal-faAeKqzz.js";import"./mergeRefs-BH0-8uDG.js";import"./index-BGxXv7Qj.js";import"./LayerContext-BQKXjR2f.js";import"./clamp-ekNJC_Xv.js";import"./isTopmostVisibleModal-ir_t5xyu.js";import"./InlineLoading-D03BY4g7.js";import"./ButtonSet-CpciK_1h.js";import"./wrapFocus-D_OEC9rG.js";import"./OverflowMenuItem-B93w6WbT.js";import"./TableToolbarSearch-tR8jcUw9.js";import"./wrapComponent-B8LU4nbd.js";import"./Search-mHwjDMK_.js";import"./useNoInteractiveChildrenForLabel-9LEF7wQN.js";import"./FormContext-DxOXjbSw.js";import"./bucket-17-Ds10TNYr.js";import"./TableToolbar-CSMaqAF5.js";import"./bucket-0-Dg5xdQ2E.js";import"./TableRow-CqHOWoTk.js";import"./bucket-1-D8y24xgx.js";import"./index-B94dkvkw.js";import"./index-BTMEph3-.js";import"./bucket-14-DBxPixcd.js";import"./useOutsideClick-Ch98XKy2.js";import"./Dropdown-DMkjCSJw.js";import"./downshift.esm-DFAfRguF.js";import"./inheritsLoose-CdLKJotq.js";import"./useNormalizedInputProps-dLRrXo0y.js";import"./index-DGlZ7jlu.js";import"./useFilterContext-D_KRIed3.js";import"./useIsomorphicEffect-9vviWEpJ.js";import"./bucket-6-D5IxmKZs.js";import"./bucket-16-Do2UUulO.js";import"./devtools-BLScGfdS.js";import"./ErrorEmptyState-BNLMJj97.js";import"./EmptyState-B-EdpOpD.js";import"./EmptyStateV2.deprecated-BTRSKhE9.js";import"./Link-BY_e4-xw.js";import"./ErrorIllustration-OwgVCuzW.js";import"./useId-DQ6fn1xO.js";import"./uuidv4-Fbcg8Vng.js";import"./NoDataEmptyState-wqPQA2nb.js";import"./NoDataIllustration-Ck_sVdIY.js";import"./NotFoundEmptyState-D9q3lmx1.js";import"./NotFoundIllustration-mq-BHbrQ.js";import"./index.esm-CUUM0ctN.js";import"./usePreviousValue-BM3WNSw-.js";import"./useResizeObserver--3FH3rp7.js";import"./getFocusableElements-D5asDxIQ.js";import"./index-DlON_jEx.js";import"./index-Dg4xMKdB.js";import"./props-helper-DxfzKyrr.js";import"./useClickOutside-DFqIcF3U.js";import"./AccordionItem-CVEJWK_O.js";import"./Checkbox-xj_wh6rC.js";import"./hasHelperText-CcJ_VphT.js";import"./RadioButton-D6ZXK-wX.js";import"./DatePicker-Clxmh0Bs.js";import"./FormGroup-DxZRF4c6.js";import"./MultiSelect-BvanfKjW.js";import"./NumberInput-B-NcDNPp.js";import"./bucket-18-BhoiM2aA.js";import"./RadioButtonGroup-BnwQP1j4.js";import"./index-DKUXVt2i.js";import"./usePrefersReducedMotion-Cqb1b2PF.js";import"./usePresence-CRdzZmMF.js";import"./ActionSet-Ce1AIKxz.js";import"./useWindowResize-CLYJ5kz1.js";import"./TagSet-DAUfjk4q.js";import"./Tag-BGACRiL_.js";import"./DefinitionTooltip-D5AqdlVZ.js";import"./DismissibleTag-CE4LtS72.js";import"./usePortalTarget-CaJ_QTbf.js";import"./OperationalTag-BIRIcJc9.js";import"./SkeletonText-bGOSVflU.js";import"./getNodeTextContent-CjFansOq.js";import"./useFocusRowExpander-C5qD1F08.js";import"./TableSelectRow-B-307FW7.js";const{action:A}=__STORYBOOK_MODULE_ACTIONS__,vo={title:"Deprecated/Datagrid/AILabel",component:h,tags:["autodocs"],parameters:{chromatic:{disableSnapshot:!0},styles:z,docs:{page:i(()=>p.createElement(H,{omitCodedExample:!0,blocks:[{description:"A Carbon AI Label can be used within the Datagrid for both column headers and rows. To include a column header AI Label, include a `aiLabel` property within your column definition and include the AILabel component as it's own custom component. <br/> The `slug` property has been deprecated. It will only be supported for a limited time in future. Please use `aiLabel` property instead.",source:{code:`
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
//# sourceMappingURL=AiLabel.stories-DQP9Jurd.js.map
