// /* eslint-disable react/display-name */
// import React from "react";
// import * as Accordion from "@radix-ui/react-accordion";
// import { cn } from "@/lib/utils";

// function InfoSection() {
//   return (
//     <div className="my-12 pt-1">
//       <div className="xs container flex  w-full flex-col-reverse  gap-16 align-middle md:h-[500px]  md:flex-row">
//         <div className="w-full  items-center pt-12 ">
//           <div>
//             <h1 className="mb-10   text-[32px] font-medium leading-9 text-black">
//               Lorem ipsum dolor sit amet consectetur.Lorem ipsum dolor sit amet
//               consectetur.
//             </h1>

//             <div className="">
//               <Accordion.Root
//                 className="AccordionRoot"
//                 type="single"
//                 defaultValue="item-1"
//                 collapsible
//               >
//                 <Accordion.Item className="AccordionItem" value="item-1">
//                   <AccordionTrigger>Is it accessible?</AccordionTrigger>
//                   <AccordionContent>
//                     Yes. It adheres to the WAI-ARIA design pattern.
//                   </AccordionContent>
//                 </Accordion.Item>

//                 <Accordion.Item className="AccordionItem" value="item-2">
//                   <AccordionTrigger>Is it unstyled?</AccordionTrigger>
//                   <AccordionContent>
//                     Yes. It's unstyled by default, giving you freedom over the
//                     look and feel.
//                   </AccordionContent>
//                 </Accordion.Item>

//                 <Accordion.Item className="AccordionItem" value="item-3">
//                   <AccordionTrigger>Can it be animated?</AccordionTrigger>
//                   <Accordion.Content className="AccordionContent">
//                     <div className="AccordionContentText">
//                       Yes! You can animate the Accordion with CSS or JavaScript.
//                     </div>
//                   </Accordion.Content>
//                 </Accordion.Item>
//               </Accordion.Root>
//             </div>
//           </div>
//         </div>
//         <img
//           className="w-full object-cover md:w-1/3"
//           src={"/assets/images/presi.png"}
//           alt={"hero"}
//         />
//       </div>
//     </div>
//   );
// }

// const AccordionTrigger = React.forwardRef(({ children, className, ...props }, forwardedRef) => (
//   <Accordion.Header className="AccordionHeader">
//     <Accordion.Trigger
//       className={cn('AccordionTrigger', className)}
//       {...props}
//       ref={forwardedRef}
//     >
//       {children}
//       <ChevronDownIcon className="AccordionChevron" aria-hidden />
//     </Accordion.Trigger>
//   </Accordion.Header>
// ));

// const AccordionContent = React.forwardRef(({ children, className, ...props }, forwardedRef) => (
//   <Accordion.Content
//     className={cn('AccordionContent', className)}
//     {...props}
//     ref={forwardedRef}
//   >
//     <div className="AccordionContentText">{children}</div>
//   </Accordion.Content>
// ));


// export default InfoSection;
